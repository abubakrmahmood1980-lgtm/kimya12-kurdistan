import java.awt.*;
import java.awt.geom.*;
import java.awt.image.BufferedImage;
import java.io.File;
import javax.imageio.ImageIO;

public class GenerateTVAssets {
    public static void main(String[] args) throws Exception {
        File resDir = new File(args.length > 0 ? args[0] : "app/src/main/res");

        // 1. Official Android TV / Google TV Leanback Banners (320x180 xhdpi & 640x360 xxhdpi)
        File xhdpi = new File(resDir, "drawable-xhdpi");
        File xxhdpi = new File(resDir, "drawable-xxhdpi");
        xhdpi.mkdirs();
        xxhdpi.mkdirs();
        ImageIO.write(renderTVBanner(320, 180), "png", new File(xhdpi, "tv_banner.png"));
        ImageIO.write(renderTVBanner(640, 360), "png", new File(xxhdpi, "tv_banner.png"));

        // 2. Standard Launcher Icons across all 5 densities (fallback for non-Leanback TV boxes)
        String[][] densities = {
            {"mipmap-mdpi", "48"},
            {"mipmap-hdpi", "72"},
            {"mipmap-xhdpi", "96"},
            {"mipmap-xxhdpi", "144"},
            {"mipmap-xxxhdpi", "192"}
        };
        for (String[] d : densities) {
            File outDir = new File(resDir, d[0]);
            outDir.mkdirs();
            int size = Integer.parseInt(d[1]);
            ImageIO.write(renderIcon(size, false), "png", new File(outDir, "ic_launcher.png"));
            ImageIO.write(renderIcon(size, true), "png", new File(outDir, "ic_launcher_round.png"));
        }

        System.out.println("Generated Android TV Leanback Banners (320x180, 640x360) + 10 mipmap icons.");
    }

    private static BufferedImage renderTVBanner(int w, int h) {
        BufferedImage img = new BufferedImage(w, h, BufferedImage.TYPE_INT_RGB);
        Graphics2D g = img.createGraphics();
        g.setRenderingHint(RenderingHints.KEY_ANTIALIASING, RenderingHints.VALUE_ANTIALIAS_ON);
        g.setRenderingHint(RenderingHints.KEY_TEXT_ANTIALIASING, RenderingHints.VALUE_TEXT_ANTIALIAS_ON);
        g.setRenderingHint(RenderingHints.KEY_RENDERING, RenderingHints.VALUE_RENDER_QUALITY);

        // Deep Emerald-Obsidian Widescreen TV Canvas
        GradientPaint bg = new GradientPaint(
                0, 0, new Color(0x06, 0x10, 0x14),
                w, h, new Color(0x09, 0x2c, 0x2c)
        );
        g.setPaint(bg);
        g.fillRect(0, 0, w, h);

        // Subtle Emerald Halo on Right
        RadialGradientPaint halo = new RadialGradientPaint(
                new Point2D.Float(w * 0.78f, h * 0.50f),
                h * 0.65f,
                new float[]{0.0f, 1.0f},
                new Color[]{new Color(16, 185, 129, 95), new Color(16, 185, 129, 0)}
        );
        g.setPaint(halo);
        g.fillRect(0, 0, w, h);

        // Subtle top & bottom emerald accent rails
        g.setColor(new Color(16, 185, 129, 170));
        g.fillRect(0, 0, w, Math.max(3, h / 45));
        g.setColor(new Color(45, 212, 191, 90));
        g.drawRect(Math.max(4, w / 64), Math.max(4, h / 36), w - Math.max(8, w / 32), h - Math.max(8, h / 18));

        // Chemistry Flask Emblem on Right Side (generous separation from left text)
        double iconSize = h * 0.68;
        double ox = w * 0.81 - iconSize / 2.0;
        double oy = h * 0.50 - iconSize / 2.0;
        drawFlaskEmblem(g, ox, oy, iconSize);

        // Crisp Brand Typography on Left Side (strictly measured so zero overlap!)
        int leftX = (int) (w * 0.068);
        g.setColor(new Color(0x34, 0xd3, 0x99));
        g.setFont(new Font("SansSerif", Font.BOLD, (int) (h * 0.088)));
        g.drawString("KURDISTAN GRADE 12", leftX, (int) (h * 0.29));

        g.setColor(new Color(0xf0, 0xfd, 0xfa));
        g.setFont(new Font("SansSerif", Font.BOLD, (int) (h * 0.215)));
        g.drawString("KIMYA 12", leftX, (int) (h * 0.56));

        // Gold Smart TV Offline Badge Pill (dynamically sized to exact FontMetrics with crisp gap!)
        Font pillFont = new Font("SansSerif", Font.BOLD, (int) (h * 0.064));
        g.setFont(pillFont);
        FontMetrics fm = g.getFontMetrics();
        String badgeText = "SMART TV  •  100% OFFLINE";
        int padX = (int) (w * 0.026);
        int pillW = fm.stringWidth(badgeText) + padX * 2;
        int pillH = (int) (h * 0.16);
        int pillX = leftX;
        int pillY = (int) (h * 0.685);

        g.setColor(new Color(251, 191, 36, 38));
        g.fillRoundRect(pillX, pillY, pillW, pillH, pillH, pillH);
        g.setColor(new Color(0xfb, 0xbf, 0x24));
        g.setStroke(new BasicStroke((float) Math.max(1.2, h * 0.01)));
        g.drawRoundRect(pillX, pillY, pillW, pillH, pillH, pillH);

        int textY = pillY + (pillH - fm.getHeight()) / 2 + fm.getAscent();
        g.drawString(badgeText, pillX + padX, textY);

        g.dispose();
        return img;
    }

    private static void drawFlaskEmblem(Graphics2D g, double ox, double oy, double size) {
        Path2D hex = new Path2D.Double();
        double cx = ox + size * 0.5, cy = oy + size * 0.52, hr = size * 0.44;
        for (int i = 0; i < 6; i++) {
            double ang = Math.toRadians(i * 60 - 90);
            double hx = cx + hr * Math.cos(ang);
            double hy = cy + hr * Math.sin(ang);
            if (i == 0) hex.moveTo(hx, hy);
            else hex.lineTo(hx, hy);
        }
        hex.closePath();
        g.setColor(new Color(45, 212, 191, 150));
        g.setStroke(new BasicStroke((float) Math.max(1.4, size * 0.028)));
        g.draw(hex);

        Path2D liquid = new Path2D.Double();
        liquid.moveTo(ox + size * 0.30, oy + size * 0.60);
        liquid.quadTo(ox + size * 0.50, oy + size * 0.54, ox + size * 0.70, oy + size * 0.60);
        liquid.lineTo(ox + size * 0.79, oy + size * 0.77);
        liquid.quadTo(ox + size * 0.82, oy + size * 0.84, ox + size * 0.74, oy + size * 0.84);
        liquid.lineTo(ox + size * 0.26, oy + size * 0.84);
        liquid.quadTo(ox + size * 0.18, oy + size * 0.84, ox + size * 0.21, oy + size * 0.77);
        liquid.closePath();
        g.setPaint(new GradientPaint(0, (float) (oy + size * 0.56), new Color(0x34, 0xd3, 0x99), 0, (float) (oy + size * 0.86), new Color(0x05, 0x96, 0x69)));
        g.fill(liquid);

        Path2D flask = new Path2D.Double();
        flask.moveTo(ox + size * 0.42, oy + size * 0.18);
        flask.lineTo(ox + size * 0.42, oy + size * 0.40);
        flask.lineTo(ox + size * 0.20, oy + size * 0.77);
        flask.quadTo(ox + size * 0.17, oy + size * 0.85, ox + size * 0.26, oy + size * 0.85);
        flask.lineTo(ox + size * 0.74, oy + size * 0.85);
        flask.quadTo(ox + size * 0.83, oy + size * 0.85, ox + size * 0.80, oy + size * 0.77);
        flask.lineTo(ox + size * 0.58, oy + size * 0.40);
        flask.lineTo(ox + size * 0.58, oy + size * 0.18);
        g.setColor(new Color(0xec, 0xfd, 0xf5));
        g.setStroke(new BasicStroke((float) Math.max(1.8, size * 0.040), BasicStroke.CAP_ROUND, BasicStroke.JOIN_ROUND));
        g.draw(flask);
        g.draw(new Line2D.Double(ox + size * 0.37, oy + size * 0.18, ox + size * 0.63, oy + size * 0.18));

        g.setColor(new Color(0xfb, 0xbf, 0x24));
        double b1 = size * 0.052;
        g.fill(new Ellipse2D.Double(ox + size * 0.44 - b1, oy + size * 0.70 - b1, b1 * 2, b1 * 2));
        g.setColor(new Color(0xa7, 0xf3, 0xd0));
        double b2 = size * 0.038;
        g.fill(new Ellipse2D.Double(ox + size * 0.56 - b2, oy + size * 0.52 - b2, b2 * 2, b2 * 2));
    }

    private static BufferedImage renderIcon(int size, boolean round) {
        BufferedImage img = new BufferedImage(size, size, BufferedImage.TYPE_INT_ARGB);
        Graphics2D g = img.createGraphics();
        g.setRenderingHint(RenderingHints.KEY_ANTIALIASING, RenderingHints.VALUE_ANTIALIAS_ON);
        g.setRenderingHint(RenderingHints.KEY_RENDERING, RenderingHints.VALUE_RENDER_QUALITY);

        double pad = size * 0.04;
        double span = size - 2 * pad;
        Shape clipShape = round
                ? new Ellipse2D.Double(pad, pad, span, span)
                : new RoundRectangle2D.Double(pad, pad, span, span, size * 0.24, size * 0.24);
        g.setClip(clipShape);

        RadialGradientPaint bgPaint = new RadialGradientPaint(
                new Point2D.Float(size * 0.5f, size * 0.42f),
                size * 0.65f,
                new float[]{0.0f, 0.6f, 1.0f},
                new Color[]{new Color(0x0b, 0x3b, 0x36), new Color(0x07, 0x1d, 0x24), new Color(0x06, 0x10, 0x14)}
        );
        g.setPaint(bgPaint);
        g.fillRect(0, 0, size, size);

        drawFlaskEmblem(g, size * 0.08, size * 0.08, size * 0.84);
        g.dispose();
        return img;
    }
}
