"use client";

import {
    createContext,
    useContext,
    useMemo,
    useCallback,
    useState,
    type ReactNode,
} from "react";

import {
    usePathname,
    useRouter,
} from "next/navigation";

import type { CameraViewName } from "../config/camera-views";

interface WorldContextValue {
    activeView: CameraViewName;
    navigateTo: (view: CameraViewName) => void;
    isReady: boolean;
    setReady: (ready: boolean) => void;
}

const ROUTE_VIEWS: Record<string, CameraViewName> = {
    "/projects": "projects",
    "/experience": "experience",
    "/skills": "skills",
};

const WorldContext =
    createContext<WorldContextValue | null>(null);

interface WorldProviderProps {
    children: ReactNode;
}

export function WorldProvider({
    children,
}: WorldProviderProps) {
    const router = useRouter();
    const pathname = usePathname();

    const [homeView, setHomeView] =
        useState<CameraViewName>(
            pathname === "/" ? "entrance" : "workstation"
        );

    const [isReady, setReady] = useState(false);

    const activeView =
        ROUTE_VIEWS[pathname] ?? homeView;

    const navigateTo = useCallback(
        (view: CameraViewName) => {
            // Entrance and workstation share the homepage.
            if (
                view === "entrance" ||
                view === "workstation"
            ) {
                setHomeView(view);

                if (pathname !== "/") {
                    router.push("/", {
                        scroll: false,
                    });
                }

                return;
            }

            // Return directly to the workstation afterward.
            setHomeView("workstation");

            const destination = `/${view}`;

            if (pathname !== destination) {
                router.push(destination, {
                    scroll: false,
                });
            }
        },
        [router, pathname]
    );

    const value = useMemo<WorldContextValue>(
        () => ({
            activeView,
            navigateTo,
            isReady,
            setReady,
        }),
        [activeView, navigateTo, isReady]
    );

    return (
        <WorldContext.Provider value={value}>
            {children}
        </WorldContext.Provider>
    );
}

export function useWorld() {
    const context = useContext(WorldContext);

    if (!context) {
        throw new Error(
            "useWorld must be used within a WorldProvider"
        );
    }

    return context;
}
