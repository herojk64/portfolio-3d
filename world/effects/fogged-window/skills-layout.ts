import { SKILLS } from "../../../data/skills";
import type { HandwrittenLine } from "./condensation-texture";

function createCategoryLayout(
    categoryName: string,
    headingY: number,
    lineSpacing: number,
    itemsPerLine: number
): HandwrittenLine[] {
    const category = SKILLS.find(
        (skill) => skill.name === categoryName
    );

    if (!category) return [];

    const lines: HandwrittenLine[] = [
        {
            text: category.name,
            y: headingY,
            heading: true,
        },
    ];

    const technologies = category.technologies;

    for (
        let i = 0;
        i < technologies.length;
        i += itemsPerLine
    ) {
        lines.push({
            text: technologies
                .slice(i, i + itemsPerLine)
                .join(" / "),

            y:
                headingY +
                lineSpacing *
                (Math.floor(i / itemsPerLine) + 1),
        });
    }

    return lines;
}

export const BACKEND_SKILLS = [
    ...createCategoryLayout("Backend", 75, 75, 2),
    ...createCategoryLayout("Databases", 470, 90, 2),
];

export const FRONTEND_SKILLS = [
    ...createCategoryLayout("Frontend", 90, 100, 2),
    ...createCategoryLayout("Infrastructure", 470, 90, 2),
];
