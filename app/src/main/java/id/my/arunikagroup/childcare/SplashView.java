package id.my.arunikagroup.childcare;

import android.content.Context;
import android.graphics.Canvas;
import android.graphics.Color;
import android.graphics.LinearGradient;
import android.graphics.Paint;
import android.graphics.Path;
import android.graphics.RadialGradient;
import android.graphics.RectF;
import android.graphics.Shader;
import android.graphics.Typeface;
import android.view.View;

/**
 * Splashscreen ChildCare Arunika by Arunika Group.
 * Identitas sendiri, beda dari BundaCare: langit hijau tua, matahari amber
 * terbit, tunas tumbuh dari bukit. Digambar native (canvas) agar ringan.
 */
public class SplashView extends View {

    private final Paint paint = new Paint(Paint.ANTI_ALIAS_FLAG);
    private long startTime = 0;
    /** Dipanggil sekali saat frame splash pertama benar-benar tampil. */
    public Runnable onFirstFrame;
    private boolean running = true;

    public SplashView(Context context) {
        super(context);
        setClickable(true); // tahan sentuhan selama splash tampil
        setBackgroundColor(0xFF1E4632); // opak penuh: menu tidak boleh mengintip
    }

    public void stop() {
        running = false;
    }

    private float dp(float value) {
        return value * getResources().getDisplayMetrics().density;
    }

    private float clamp01(float v) {
        return Math.max(0f, Math.min(1f, v));
    }

    private float easeOut(float v) {
        v = clamp01(v);
        return 1f - (1f - v) * (1f - v) * (1f - v);
    }

    @Override
    protected void onDraw(Canvas canvas) {
        super.onDraw(canvas);
        int w = getWidth();
        int h = getHeight();
        if (w == 0 || h == 0) return;
        if (startTime == 0) {
            startTime = System.currentTimeMillis();
            if (onFirstFrame != null) onFirstFrame.run();
        }
        float t = (System.currentTimeMillis() - startTime) / 1000f;

        // Langit hijau tua -> sage
        paint.setShader(new LinearGradient(0, 0, 0, h,
                new int[]{0xFF1E4632, 0xFF2C5A40, 0xFF3E7C59},
                new float[]{0f, 0.55f, 1f}, Shader.TileMode.CLAMP));
        canvas.drawRect(0, 0, w, h, paint);
        paint.setShader(null);

        float cx = w / 2f;
        float horizon = h * 0.66f;

        // Matahari amber terbit di belakang tunas
        float sun = easeOut(t / 1.1f);
        float sunCy = horizon - dp(150) * sun;
        paint.setShader(new RadialGradient(cx, sunCy, dp(150),
                0x59F2D492, 0x00F2D492, Shader.TileMode.CLAMP));
        canvas.drawRect(0, 0, w, h, paint);
        paint.setShader(null);
        paint.setStyle(Paint.Style.FILL);
        paint.setColor(Color.argb((int) (235 * sun), 242, 183, 90));
        canvas.drawCircle(cx, sunCy, dp(34), paint);
        paint.setStyle(Paint.Style.STROKE);
        paint.setStrokeWidth(dp(2));
        paint.setColor(Color.argb((int) (110 * sun), 242, 212, 146));
        canvas.drawCircle(cx, sunCy, dp(48), paint);

        // Bintang/titik cahaya halus
        paint.setStyle(Paint.Style.FILL);
        float[][] stars = {{0.14f, 0.10f}, {0.84f, 0.14f}, {0.24f, 0.24f},
                {0.76f, 0.30f}, {0.10f, 0.38f}, {0.90f, 0.44f}};
        for (int i = 0; i < stars.length; i++) {
            double tw = 0.45 + 0.55 * Math.abs(Math.sin(t * 1.6 + i * 1.3));
            paint.setColor(Color.argb((int) (120 * tw), 255, 246, 220));
            canvas.drawCircle(w * stars[i][0], h * stars[i][1], dp(1.8f), paint);
        }

        // Bukit berlapis di bawah
        paint.setColor(0xFF356B4C);
        canvas.drawOval(new RectF(-w * 0.45f, horizon - dp(26), w * 0.72f, horizon + dp(190)), paint);
        paint.setColor(0xFF2C5A40);
        canvas.drawOval(new RectF(w * 0.28f, horizon - dp(6), w * 1.5f, horizon + dp(210)), paint);
        paint.setColor(0xFF24493A);
        canvas.drawRect(0, horizon + dp(86), w, h, paint);
        canvas.drawOval(new RectF(-w * 0.2f, horizon + dp(52), w * 1.2f, horizon + dp(150)), paint);

        // Tunas tumbuh: batang memanjang, daun membuka
        float grow = easeOut((t - 0.25f) / 0.9f);
        float baseY = horizon + dp(74);
        float stemTop = baseY - dp(118) * grow;
        paint.setStyle(Paint.Style.STROKE);
        paint.setStrokeCap(Paint.Cap.ROUND);
        paint.setStrokeWidth(dp(9));
        paint.setColor(0xFFFFFFFF);
        if (grow > 0) canvas.drawLine(cx, baseY, cx, stemTop, paint);
        // garis tanah
        paint.setStrokeWidth(dp(8));
        canvas.drawLine(cx - dp(46), baseY + dp(4), cx + dp(46), baseY + dp(4), paint);

        float leaf = easeOut((t - 0.75f) / 0.7f);
        if (leaf > 0) {
            canvas.save();
            canvas.translate(cx, stemTop + dp(16));
            canvas.scale(leaf, leaf);
            paint.setStyle(Paint.Style.FILL);
            paint.setColor(0xFFDCEBDF);
            canvas.drawPath(leafPath(dp(46), -1), paint);
            paint.setColor(0xFFFFFFFF);
            canvas.drawPath(leafPath(dp(52), 1), paint);
            canvas.restore();
        }

        // Judul + tagline muncul setelah tunas tumbuh
        float textIn = easeOut((t - 1.0f) / 0.6f);
        int alpha = (int) (255 * textIn);
        float rise = dp(14) * (1f - textIn);
        paint.setTextAlign(Paint.Align.CENTER);
        paint.setTypeface(Typeface.create("serif", Typeface.BOLD));
        paint.setTextSize(dp(42));
        paint.setColor(Color.argb(alpha, 255, 255, 255));
        canvas.drawText("ChildCare", cx, h * 0.24f + rise, paint);

        paint.setColor(Color.argb(alpha, 242, 212, 146));
        canvas.drawRoundRect(new RectF(cx - dp(24), h * 0.24f + dp(14) + rise,
                cx + dp(24), h * 0.24f + dp(17.5f) + rise), dp(2), dp(2), paint);

        paint.setTypeface(Typeface.create("sans-serif", Typeface.NORMAL));
        paint.setTextSize(dp(13.5f));
        paint.setColor(Color.argb((int) (225 * textIn), 220, 235, 223));
        canvas.drawText("Tumbuh Kembang 0–5 Tahun · Berbasis Bukti", cx,
                h * 0.24f + dp(44) + rise, paint);

        // Credit bawah di atas bukit gelap
        paint.setTextSize(dp(11));
        paint.setColor(Color.argb((int) (180 * textIn), 220, 235, 223));
        canvas.drawText("by", cx, h - dp(58), paint);
        paint.setTypeface(Typeface.create("sans-serif", Typeface.BOLD));
        paint.setTextSize(dp(15));
        paint.setColor(Color.argb(alpha, 242, 212, 146));
        canvas.drawText("Arunika Group", cx, h - dp(36), paint);

        if (running) postInvalidateDelayed(16);
    }

    private Path leafPath(float s, int dir) {
        Path path = new Path();
        path.moveTo(0, 0);
        path.cubicTo(dir * s * 0.08f, -s * 0.85f, dir * s * 0.7f, -s * 1.15f, dir * s * 1.2f, -s * 1.15f);
        path.cubicTo(dir * s * 1.2f, -s * 0.4f, dir * s * 0.65f, 0, 0, 0);
        path.close();
        return path;
    }
}
