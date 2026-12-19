import {
    CanvasTexture,
    LinearFilter,
    SRGBColorSpace,
} from "three";

export interface HandwrittenLine {
    text: string;
    y: number;
    heading?: boolean;
}

const SIZE = 768;

function createCanvas() {
    const canvas = document.createElement("canvas");

    canvas.width = SIZE;
    canvas.height = SIZE;

    return canvas;
}

// Deterministic randomness prevents the droplets
// from changing position on each redraw.
function createRandom(seed: number) {
    return () => {
        seed = (seed * 16807) % 2147483647;
        return (seed - 1) / 2147483646;
    };
}

export function createCondensationTexture(
    lines: HandwrittenLine[],
    seed = 42
) {
    const base = createCanvas();
    const baseContext = base.getContext("2d")!;

    const canvas = createCanvas();
    const context = canvas.getContext("2d")!;

    const random = createRandom(seed);

    // Condensation gradient.
    const gradient = baseContext.createLinearGradient(
        0, 0, SIZE, SIZE
    );

    gradient.addColorStop(0, "rgba(194, 207, 216, 0.94)");
    gradient.addColorStop(0.5, "rgba(161, 180, 191, 0.88)");
    gradient.addColorStop(1, "rgba(112, 136, 151, 0.85)");

    baseContext.fillStyle = gradient;
    baseContext.fillRect(0, 0, SIZE, SIZE);

    // Fine moisture grain.
    for (let i = 0; i < 18000; i++) {
        const x = random() * SIZE;
        const y = random() * SIZE;
        const alpha = random() * 0.1;

        baseContext.fillStyle =
            `rgba(255, 255, 255, ${alpha})`;

        baseContext.fillRect(x, y, 1.5, 1.5);
    }

    // Condensation droplets.
    for (let i = 0; i < 350; i++) {
        const x = random() * SIZE;
        const y = random() * SIZE;

        const radius = 0.8 + random() * 3.5;

        baseContext.beginPath();

        baseContext.ellipse(
            x,
            y,
            radius,
            radius * 1.4,
            0,
            0,
            Math.PI * 2
        );

        baseContext.fillStyle = "rgba(45, 65, 80, 0.12)";
        baseContext.fill();

        baseContext.beginPath();

        baseContext.arc(
            x - radius * 0.25,
            y - radius * 0.3,
            radius * 0.35,
            0,
            Math.PI * 2
        );

        baseContext.fillStyle = "rgba(255, 255, 255, 0.35)";
        baseContext.fill();
    }

    // A few subtle vertical moisture trails.
    for (let i = 0; i < 22; i++) {
        const x = random() * SIZE;
        const y = random() * SIZE;
        const length = 15 + random() * 85;

        baseContext.beginPath();
        baseContext.moveTo(x, y);

        baseContext.bezierCurveTo(
            x + 3,
            y + length * 0.3,
            x - 2,
            y + length * 0.7,
            x + 1,
            y + length
        );

        baseContext.strokeStyle = "rgba(65, 85, 95, 0.12)";
        baseContext.lineWidth = 1 + random() * 2;
        baseContext.stroke();
    }

    const texture = new CanvasTexture(canvas);

    texture.colorSpace = SRGBColorSpace;
    texture.generateMipmaps = false;
    texture.minFilter = LinearFilter;
    texture.magFilter = LinearFilter;

    function draw(progress: number) {
        context.globalCompositeOperation = "source-over";

        context.clearRect(0, 0, SIZE, SIZE);
        context.drawImage(base, 0, 0);

        lines.forEach((line, index) => {
            const reveal = Math.max(
                0,
                Math.min(1, progress * lines.length - index)
            );

            if (reveal === 0) return;

            context.save();

            const fontSize = line.heading ? 64 : 44;

            context.font = `
                ${fontSize}px "Segoe Print",
                "Bradley Hand",
                "Comic Sans MS",
                cursive
            `;

            context.textBaseline = "middle";
            context.textAlign = "left";

            const left = 72;
            const maxWidth = SIZE - left * 2;

            const textWidth = Math.min(
                context.measureText(line.text).width,
                maxWidth
            );

            // Reveal each line gradually, from left to right.
            context.beginPath();

            context.rect(
                left - 8,
                line.y - fontSize,
                (textWidth + 16) * reveal,
                fontSize * 2
            );

            context.clip();

            // Clear the condensation beneath the handwriting.
            context.globalCompositeOperation = "destination-out";

            context.fillStyle = "rgba(0, 0, 0, 0.98)";
            context.shadowColor = "rgba(0, 0, 0, 0.65)";
            context.shadowBlur = 3;

            context.fillText(
                line.text,
                left,
                line.y,
                maxWidth
            );

            // Restore normal compositing.
            context.globalCompositeOperation = "source-over";

            context.shadowBlur = 0;
            context.shadowColor = "transparent";

            // Strengthen the edges of the handwritten strokes.
            context.lineJoin = "round";
            context.lineWidth = line.heading ? 2.5 : 1.5;
            context.strokeStyle = "rgba(25, 35, 45, 0.85)";

            context.strokeText(
                line.text,
                left,
                line.y,
                maxWidth
            );

            // Darken the cleared glass for consistent readability.
            context.fillStyle = "rgba(18, 28, 38, 0.94)";

            context.fillText(
                line.text,
                left,
                line.y,
                maxWidth
            );



            context.restore();
        });

        texture.needsUpdate = true;
    }

    draw(0);

    return {
        texture,
        draw,
    };
}
