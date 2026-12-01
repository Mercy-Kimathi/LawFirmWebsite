import "./card.css";
export default function ServiceCard ({Icon, title, text}){
    return(
        <div className="service-card">
            
            <div className="service-icon">
                <Icon size={24} color="brown" />
            </div>
            <div>
                <h3 className="service-title">{title}</h3>
                <p className="service-text">{text}</p>
            </div>
        </div>
    )
}