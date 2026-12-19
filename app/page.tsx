import IntroductionVisibility from "@/world/components/introduction-visibility";
import { indexMetadata } from "./_meta";
import Introduction from "./_sections/introduction";

export const metadata = indexMetadata;

export default function Home() {
    return (
        <IntroductionVisibility>
            <Introduction />
        </IntroductionVisibility>
    );
}
