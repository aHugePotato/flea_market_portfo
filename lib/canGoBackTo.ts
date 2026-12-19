type NavigationEntry = {
    url: string | null;
};

type NavigationApi = {
    currentEntry: { index: number } | null;
    entries(): NavigationEntry[];
};

export default function canGoBackTo(url: string, steps = 1) {
    if (typeof window === "undefined" || !Number.isInteger(steps) || steps < 1) return false;

    const navigation: NavigationApi = (window as any).navigation;
    if (!navigation) return false;

    const currentIndex = navigation.currentEntry?.index;
    if (currentIndex === undefined || currentIndex < steps) return false;

    const destinationEntry = navigation.entries()[currentIndex - steps];
    if (!destinationEntry?.url) return false;

    const destination = new URL(destinationEntry.url);
    const to = new URL(url, window.location.href);
    return destination.origin === window.location.origin &&
        to.origin === window.location.origin &&
        destination.pathname === to.pathname;
}
