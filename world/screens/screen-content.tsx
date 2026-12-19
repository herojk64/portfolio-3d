export type ScreenType = "editor" | "metrics" | "terminal";

const code = `from services import BookingService
from repositories import OrderRepository

class BookingController:
    def __init__(self, repository):
        self.service = BookingService(repository)

    async def create_booking(self, session):
        await self.service.validate(session)
        order = await self.service.reserve(session)
        return order

# Processing booking workflow`;

const logs = [
    "[INFO] Initializing API gateway",
    "[OK] PostgreSQL connected",
    "[OK] Redis connected",
    "[INFO] Loading services",
    "[OK] Authentication service ready",
    "[OK] Booking service ready",
    "[INFO] Processing event queue",
    "[OK] Transaction validated",
    "[INFO] Synchronizing inventory",
    "[OK] Health check passed",
];

export function drawScreen(
    ctx: CanvasRenderingContext2D,
    type: ScreenType,
    time: number
) {
    const { width, height } = ctx.canvas;

    ctx.fillStyle = "#080d13";
    ctx.fillRect(0, 0, width, height);

    // Window header
    ctx.fillStyle = "#15212c";
    ctx.fillRect(0, 0, width, 28);

    ["#e56b6f", "#d9a45b", "#56d6be"].forEach((color, i) => {
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(12 + i * 13, 14, 3, 0, Math.PI * 2);
        ctx.fill();
    });

    ctx.font = "12px monospace";
    ctx.fillStyle = "#a0b5c8";

    if (type === "editor") {
        ctx.fillText("booking_controller.py", 65, 18);

        const count = Math.min(
            code.length,
            65 + Math.floor(time * 24) % (code.length + 80)
        );

        const lines = code.slice(0, count).split("\n");

        lines.slice(-12).forEach((line, index) => {
            const y = 48 + index * 18;

            ctx.fillStyle = "#526477";
            ctx.fillText(String(index + 1).padStart(2, "0"), 12, y);

            ctx.fillStyle = line.trim().startsWith("#")
                ? "#56d6be"
                : /class |def |import /.test(line)
                    ? "#b89cff"
                    : "#b8d5ed";

            ctx.fillText(line, 42, y);
        });
    }

    if (type === "metrics") {
        ctx.fillText("SYSTEM MONITOR — DEMO", 65, 18);

        ctx.fillStyle = "#56d6be";
        ctx.font = "bold 19px monospace";
        ctx.fillText("SYSTEM OPERATIONAL", 18, 57);

        // Animated activity graph
        ctx.strokeStyle = "#56d6be";
        ctx.lineWidth = 2;
        ctx.beginPath();

        for (let x = 0; x <= 470; x += 5) {
            const y =
                120 +
                Math.sin(x * 0.035 + time * 2) * 18 +
                Math.sin(x * 0.09 - time) * 12;

            if (x === 0) ctx.moveTo(18 + x, y);
            else ctx.lineTo(18 + x, y);
        }

        ctx.stroke();

        ["API LOAD", "DATABASE", "CACHE", "WORKERS"].forEach(
            (label, index) => {
                const x = 18 + index * 122;

                const value =
                    0.45 +
                    Math.sin(time * 0.8 + index * 1.5) * 0.25;

                ctx.fillStyle = "#71899e";
                ctx.font = "11px monospace";
                ctx.fillText(label, x, 182);

                ctx.fillStyle = "#192630";
                ctx.fillRect(x, 192, 105, 12);

                ctx.fillStyle = "#56d6be";
                ctx.fillRect(x, 192, 105 * value, 12);
            }
        );
    }

    if (type === "terminal") {
        ctx.fillText("amit@dev: ~/workspace — DEMO", 65, 18);

        const offset = Math.floor(time * 1.5);

        for (let i = 0; i < 10; i++) {
            const log = logs[(offset + i) % logs.length];

            ctx.fillStyle = log.startsWith("[OK]")
                ? "#56d6be"
                : "#829bb2";

            ctx.fillText(log, 15, 48 + i * 20);
        }

        ctx.fillStyle = "#56d6be";
        ctx.fillText("amit@dev:~$ ▌", 15, 258);
    }

    ctx.fillStyle = "#15212c";
    ctx.fillRect(0, height - 16, width, 16);

    ctx.font = "10px monospace";
    ctx.fillStyle = "#56d6be";
    ctx.fillText("DEVELOPER WORLD  /  SIMULATION", 10, height - 5);
}
