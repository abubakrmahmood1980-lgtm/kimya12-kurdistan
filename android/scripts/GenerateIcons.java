import java.awt.*;
import java.awt.geom.*;
import java.awt.image.BufferedImage;
import java.io.File;
import javax.imageio.ImageIO;

public class GenerateIcons {
    public static void main(String[] args) throws Exception {
        File resDir = new File(args.length > 0 ? args[0] : "app/src/main/res");
        String[][] densities = {
            {"mipmap-mdpi", "48"},
            {"mipmap-hdpi", "72"},
            {"mipmap-xhdpi", "96"},
            {"mipmap-xxhdpi", "144"},
            {"mipmap-xxxhdpi", "192"}
        };
        for (String[] d : densities) {
            File outDir = new File(resDir, d[0]);
            if (!outDir.exists() && !outDir.mkdirs()) {
                throw new RuntimeException("Failed to create dir: " + outDir);
            }
            int size = Integer.parseInt(d[1]);
            ImageIO.write(renderIcon(size, false), "png", new File(outDir, "ic_launcher.png"));
            ImageIO.write(renderIcon(size, true), "png", new File(outDir, "ic_launcher_round.png"));
        }
        System.out.println("Generated 10 crisp Chemistry PNG launcher icons across all 5 densities.");
    }

    private static BufferedImage renderIcon(int size, boolean round) {
        BufferedImage img = new BufferedImage(size, size, BufferedImage.TYPE_INT_ARGB);
        Graphics2D g = img.createGraphics();
        g.setRenderingHint(RenderingHints.KEY_ANTIALIASING, RenderingHints.VALUE_ANTIALIAS_ON);
        g.setRenderingHint(RenderingHints.KEY_RENDERING, RenderingHints.VALUE_RENDER_QUALITY);
        g.setRenderingHint(RenderingHints.KEY_STROKE_CONTROL, RenderingHints.VALUE_STROKE_PURE);

        double pad = size * 0.04;
        double span = size - 2 * pad;
        Shape clipShape = round
                ? new Ellipse2D.Double(pad, pad, span, span)
                : new RoundRectangle2D.Double(pad, pad, span, span, size * 0.24, size * 0.24);
        g.setClip(clipShape);

        // Deep Emerald-Obsidian Chemistry Background
        RadialGradientPaint bgPaint = new RadialGradientPaint(
                new Point2D.Float(size * 0.5f, size * 0.42f),
                size * 0.65f,
                new float[]{0.0f, 0.6f, 1.0f},
                new Color[]{new Color(0x0b, 0x3b, 0x36), new Color(0x07, 0x1d, 0x24), new Color(0x06, 0x10, 0x14)}
        );
        g.setPaint(bgPaint);
        g.fillRect(0, 0, size, size);

        // Subtle outer border ring
        g.setStroke(new BasicStroke((float) Math.max(1.2, size * 0.022)));
        g.setColor(new Color(45, 212, 191, 90));
        g.draw(clipShape);

        // Benzene Hexagon Outline
        Path2D hex = new Path2D.Double();
        double cx = size * 0.5, cy = size * 0.52, hr = size * 0.36;
        for (int i = 0; i < 6; i++) {
            double ang = Math.toRadians(i * 60 - 90);
            double hx = cx + hr * Math.cos(ang);
            double hy = cy + hr * Math.sin(ang);
            if (i == 0) hex.moveTo(hx, hy);
            else hex.lineTo(hx, hy);
        }
        hex.closePath();
        g.setColor(new Color(45, 212, 191, 130));
        g.setStroke(new BasicStroke((float) Math.max(1.4, size * 0.024)));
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

        // Erlenmeyer Flask Outline
        Path2D flask = new Path2D.Double();
        flask.moveTo(size * 0.43, size * 0.23);
        flask.lineTo(size * 0.43, size * 0.42);
        flask.lineTo(size * 0.25, size * 0.73);
        flask.quadTo(size * 0.22, size * 0.80, size * 0.30, size * 0.80);
        flask.lineTo(size * 0.70, size * 0.80);
        flask.quadTo(size * 0.78, size * 0.80, size * 0.75, size * 0.73);
        flask.lineTo(size * 0.57, size * 0.42);
        flask.lineTo(size * 0.57, size * 0.23);
        g.setColor(new Color(0xec, 0xfd, 0xf5));
        g.setStroke(new BasicStroke((float) Math.max(1.8, size * 0.036), BasicStroke.CAP_ROUND, BasicStroke.JOIN_ROUND));
        g.draw(flask);
        g.draw(new Line2D.Double(size * 0.39, size * 0.23, size * 0.61, size * 0.23));

        // Glowing Reaction Bubbles
        g.setColor(new Color(0xfb, 0xbf, 0x24));
        double b1 = size * 0.045;
        g.fill(new Ellipse2D.Double(size * 0.45 - b1, size * 0.67 - b1, b1 * 2, b1 * 2));
        g.setColor(new Color(0xa7, 0xf3, 0xd0));
        double b2 = size * 0.034;
        g.fill(new Ellipse2D.Double(size * 0.55 - b2, size * 0.52 - b2, b2 * 2, b2 * 2));
        g.setColor(new Color(0xfe, 0xf0, 0x8a));
        double b3 = size * 0.028;
        g.fill(new Ellipse2D.Double(size * 0.49 - b3, size * 0.37 - b3, b3 * 2, b3 * 2));

        g.dispose();
        return img;
    }
}
