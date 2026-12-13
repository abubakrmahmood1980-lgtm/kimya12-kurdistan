import java.awt.*;
import java.awt.geom.*;
import java.awt.image.BufferedImage;
import java.io.File;
import javax.imageio.ImageIO;

public class GenerateAppleIcons {
    public static void main(String[] args) throws Exception {
        if (args.length < 2) {
            throw new IllegalArgumentException("Usage: java GenerateAppleIcons.java <AppIconSetDir> <WebPublicDir>");
        }
        File appIconDir = new File(args[0]);
        File webPublicDir = new File(args[1]);
        if (!appIconDir.exists() && !appIconDir.mkdirs()) {
            throw new RuntimeException("Cannot create dir: " + appIconDir);
        }
        if (!webPublicDir.exists() && !webPublicDir.mkdirs()) {
            throw new RuntimeException("Cannot create dir: " + webPublicDir);
        }

        // Apple App Store requires 1024x1024 opaque RGB PNG (no alpha channel)
        ImageIO.write(renderOpaqueIcon(1024), "png", new File(appIconDir, "AppIcon-1024.png"));
        // Safari Home Screen & PWA icons
        ImageIO.write(renderOpaqueIcon(180), "png", new File(webPublicDir, "apple-touch-icon.png"));
        ImageIO.write(renderOpaqueIcon(192), "png", new File(webPublicDir, "icon-192.png"));
        ImageIO.write(renderOpaqueIcon(512), "png", new File(webPublicDir, "icon-512.png"));

        System.out.println("Generated Apple AppIcon-1024.png + Safari PWA icons (180, 192, 512).");
    }

    private static BufferedImage renderOpaqueIcon(int size) {
        BufferedImage img = new BufferedImage(size, size, BufferedImage.TYPE_INT_RGB);
        Graphics2D g = img.createGraphics();
        g.setRenderingHint(RenderingHints.KEY_ANTIALIASING, RenderingHints.VALUE_ANTIALIAS_ON);
        g.setRenderingHint(RenderingHints.KEY_RENDERING, RenderingHints.VALUE_RENDER_QUALITY);
        g.setRenderingHint(RenderingHints.KEY_STROKE_CONTROL, RenderingHints.VALUE_STROKE_PURE);

        // Full-bleed radial emerald-obsidian lab background (Apple applies squircle mask automatically)
        RadialGradientPaint bgPaint = new RadialGradientPaint(
                new Point2D.Float(size * 0.50f, size * 0.42f),
                size * 0.68f,
                new float[]{0.0f, 0.58f, 1.0f},
                new Color[]{new Color(0x0c, 0x45, 0x3e), new Color(0x07, 0x1e, 0x26), new Color(0x06, 0x10, 0x14)}
        );
        g.setPaint(bgPaint);
        g.fillRect(0, 0, size, size);

        // Soft emerald laboratory glow
        RadialGradientPaint glow = new RadialGradientPaint(
                new Point2D.Float(size * 0.50f, size * 0.62f),
                size * 0.36f,
                new float[]{0.0f, 1.0f},
                new Color[]{new Color(16, 185, 129, 95), new Color(16, 185, 129, 0)}
        );
        g.setPaint(glow);
        g.fillOval((int) (size * 0.14), (int) (size * 0.26), (int) (size * 0.72), (int) (size * 0.72));

        // Benzene Hexagon Outline Behind Flask
        Path2D hex = new Path2D.Double();
        double cx = size * 0.50, cy = size * 0.51, hr = size * 0.355;
        for (int i = 0; i < 6; i++) {
            double ang = Math.toRadians(i * 60 - 90);
            double hx = cx + hr * Math.cos(ang);
            double hy = cy + hr * Math.sin(ang);
            if (i == 0) hex.moveTo(hx, hy);
            else hex.lineTo(hx, hy);
        }
        hex.closePath();
        g.setColor(new Color(45, 212, 191, 135));
        g.setStroke(new BasicStroke((float) (size * 0.022), BasicStroke.CAP_ROUND, BasicStroke.JOIN_ROUND));
        g.draw(hex);

        // Glowing Emerald Liquid Inside Flask
        Path2D liquid = new Path2D.Double();
        liquid.moveTo(size * 0.34, size * 0.59);
        liquid.quadTo(size * 0.50, size * 0.54, size * 0.66, size * 0.59);
        liquid.lineTo(size * 0.74, size * 0.73);
        liquid.quadTo(size * 0.77, size * 0.79, size * 0.70, size * 0.79);
        liquid.lineTo(size * 0.30, size * 0.79);
        liquid.quadTo(size * 0.23, size * 0.79, size * 0.26, size * 0.73);
        liquid.closePath();
        GradientPaint liqPaint = new GradientPaint(
                0, (float) (size * 0.56), new Color(0x34, 0xd3, 0x99),
                0, (float) (size * 0.80), new Color(0x05, 0x96, 0x69)
        );
        g.setPaint(liqPaint);
        g.fill(liquid);

        // Erlenmeyer Flask Glass Outline
        Path2D flask = new Path2D.Double();
        flask.moveTo(size * 0.43, size * 0.22);
        flask.lineTo(size * 0.43, size * 0.42);
        flask.lineTo(size * 0.25, size * 0.73);
        flask.quadTo(size * 0.22, size * 0.80, size * 0.30, size * 0.80);
        flask.lineTo(size * 0.70, size * 0.80);
        flask.quadTo(size * 0.78, size * 0.80, size * 0.75, size * 0.73);
        flask.lineTo(size * 0.57, size * 0.42);
        flask.lineTo(size * 0.57, size * 0.22);
        g.setColor(new Color(0xec, 0xfd, 0xf5));
        g.setStroke(new BasicStroke((float) (size * 0.034), BasicStroke.CAP_ROUND, BasicStroke.JOIN_ROUND));
        g.draw(flask);
        g.draw(new Line2D.Double(size * 0.39, size * 0.22, size * 0.61, size * 0.22));

        // Glowing Golden & Mint Reaction Bubbles
        g.setColor(new Color(0xfb, 0xbf, 0x24));
        double b1 = size * 0.044;
        g.fill(new Ellipse2D.Double(size * 0.45 - b1, size * 0.67 - b1, b1 * 2, b1 * 2));
        g.setColor(new Color(0xa7, 0xf3, 0xd0));
        double b2 = size * 0.033;
        g.fill(new Ellipse2D.Double(size * 0.55 - b2, size * 0.52 - b2, b2 * 2, b2 * 2));
        g.setColor(new Color(0xfe, 0xf0, 0x8a));
        double b3 = size * 0.027;
        g.fill(new Ellipse2D.Double(size * 0.49 - b3, size * 0.37 - b3, b3 * 2, b3 * 2));

        g.dispose();
        return img;
    }
}
