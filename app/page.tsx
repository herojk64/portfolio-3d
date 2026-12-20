import IntroductionVisibility from "@/world/components/introduction-visibility";
import { indexMetadata } from "./_meta";
import Introduction from "./_sections/introduction";
import type { Metadata } from "next";

export const metadata: Metadata = indexMetadata;

export default function Home() {
    return (
        <IntroductionVisibility>
            <Introduction />
        </IntroductionVisibility>
    );
}
