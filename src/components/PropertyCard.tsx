import React from 'react';
import { Property } from '../types';
import '../css/main.css';

interface PropertyCardProps {
    property: Property;
    onEdit?: (property: Property) => void;
    onDelete?: (id: number) => void;
    onMarkSold?: (id: number) => void;
}

const PropertyCard: React.FC<PropertyCardProps> = ({ property, onEdit, onDelete, onMarkSold }) => {
    return (
        <div className={`property-card ${property.sold ? 'sold' : ''}`}>
            <img src={property.image_url} alt={property.title} />
            <div className="details">
                <h3>{property.title}</h3>
                <p className="price">₹{property.price.toLocaleString()}</p>
                <p className="location">{property.location}, {property.city}</p>
                <div className="features">
                    <span>{property.bedrooms} Bed</span>
                    <span>{property.area}</span>
                    <span>{property.property_type}</span>
                </div>
                <div className="card-buttons">
                    {!property.sold && onMarkSold && (
                        <button className="btn success" onClick={() => onMarkSold(property.property_id)}>Mark as Sold</button>
                    )}
                    {onEdit && <button className="btn primary" onClick={() => onEdit(property)}>Edit</button>}
                    {onDelete && <button className="btn error" onClick={() => onDelete(property.property_id)}>Delete</button>}
                </div>
                {property.sold && <span className="sold-label">SOLD</span>}
            </div>
        </div>
    );
};

export default PropertyCard;
