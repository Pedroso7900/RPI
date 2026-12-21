interface PlaceholderPageProps {
    title: string;
}

export default function PlaceholderPage({
    title,
}:  PlaceholderPageProps) {
    return (
        <section>
            <h1>{title}</h1>

            <p style={{ color: "var(--color-text-secondary)" }}>
                This module is under development.
            </p>
        </section>
    )
}
