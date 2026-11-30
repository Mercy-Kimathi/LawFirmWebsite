import "./background.css";

export default function Background() {
    return (
        <div className="animated-bg" aria-hidden="true">
            <div
                className="bg-image"
                style={{ backgroundImage: "url('/background.jpg')" }}
            />
            <div className="bg-overlay" />
        </div>
    );
}