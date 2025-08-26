import React, { useState, useEffect } from 'react';
import { Property } from '../types';
import '../css/main.css';

const API_URL = 'http://localhost:5000';

const PropertyManager: React.FC = () => {
    const [properties, setProperties] = useState<Property[]>([]);
    const [error, setError] = useState('');
    const [message, setMessage] = useState('');
    const [formData, setFormData] = useState<Omit<Property, 'property_id' | 'sold'>>({
        title: '',
        description: '',
        price: 0,
        location: '',
        property_type: '',
        bedrooms: 0,
        area: '',
        city: '',
        state: '',
        image_url: '',
    });
    const [editingId, setEditingId] = useState<number | null>(null);

    // Fetch all properties
    const fetchProperties = async () => {
        try {
            const response = await fetch(`${API_URL}/api/properties`);
            const data = await response.json();
            setProperties(data);
        } catch (err) {
            setError('Failed to fetch properties.');
        }
    };

    useEffect(() => {
        fetchProperties();
    }, []);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: name === 'price' || name === 'bedrooms' ? Number(value) : value
        }));
    };

    // Add or edit property
    const handleAddOrEditProperty = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setMessage('');

        const url = editingId ? `${API_URL}/api/properties/${editingId}` : `${API_URL}/api/properties`;
        const method = editingId ? 'PUT' : 'POST';

        try {
            const response = await fetch(url, {
                method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });
            const data = await response.json();
            if (response.ok) {
                setMessage(data.message);
                setFormData({
                    title: '',
                    description: '',
                    price: 0,
                    location: '',
                    property_type: '',
                    bedrooms: 0,
                    area: '',
                    city: '',
                    state: '',
                    image_url: '',
                });
                setEditingId(null);
                fetchProperties();
            } else {
                setError(data.error || 'Operation failed.');
            }
        } catch (err) {
            setError('Unexpected error.');
        }
    };

    // Delete property
    const handleDeleteProperty = async (id: number) => {
        if (!window.confirm('Are you sure you want to delete this property?')) return;
        try {
            const response = await fetch(`${API_URL}/api/properties/${id}`, { method: 'DELETE' });
            const data = await response.json();
            if (response.ok) {
                setMessage(data.message);
                fetchProperties();
            } else {
                setError(data.error || 'Delete failed.');
            }
        } catch (err) {
            setError('Unexpected error.');
        }
    };

    // Mark property as sold
    const handleMarkSold = async (id: number) => {
        try {
            const response = await fetch(`${API_URL}/api/properties/${id}/sold`, { method: 'PUT' });
            const data = await response.json();
            if (response.ok) {
                setMessage(data.message);
                fetchProperties();
            } else {
                setError(data.error || 'Mark as sold failed.');
            }
        } catch (err) {
            setError('Unexpected error.');
        }
    };

    // Edit property - fill form
    const handleEditProperty = (property: Property) => {
        setFormData({ ...property });
        setEditingId(property.property_id);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <div className="container">
            <h1>Manage Properties</h1>
            {message && <div className="alert success">{message}</div>}
            {error && <div className="alert error">{error}</div>}

            {/* Add/Edit Form */}
            <form onSubmit={handleAddOrEditProperty} className="property-form">
                <h2>{editingId ? 'Edit Property' : 'Add New Property'}</h2>
                <input name="title" placeholder="Title" value={formData.title} onChange={handleChange} required />
                <textarea name="description" placeholder="Description" value={formData.description} onChange={handleChange} required />
                <input name="price" type="number" placeholder="Price" value={formData.price} onChange={handleChange} required />
                <input name="location" placeholder="Location" value={formData.location} onChange={handleChange} required />
                <select name="property_type" value={formData.property_type} onChange={handleChange} required>
                    <option value="">Select Type</option>
                    <option value="residential">Residential</option>
                    <option value="commercial">Commercial</option>
                    <option value="land">Land</option>
                </select>
                <input name="bedrooms" type="number" placeholder="Bedrooms" value={formData.bedrooms} onChange={handleChange} />
                <input name="area" placeholder="Area (e.g., 1200 sqft)" value={formData.area} onChange={handleChange} required />
                <input name="city" placeholder="City" value={formData.city} onChange={handleChange} required />
                <input name="state" placeholder="State" value={formData.state} onChange={handleChange} required />
                <input name="image_url" placeholder="Image URL" value={formData.image_url} onChange={handleChange} required />
                <button type="submit" className="btn primary">{editingId ? 'Update Property' : 'Add Property'}</button>
            </form>

            {/* Properties List */}
            <h2>Your Properties</h2>
            <div className="property-grid">
                {properties.length > 0 ? properties.map(p => (
                    <div key={p.property_id} className={`property-card ${p.sold ? 'sold' : ''}`}>
                        <img src={p.image_url} alt={p.title} />
                        <h3>{p.title}</h3>
                        <p>₹{p.price.toLocaleString()}</p>
                        <p>{p.location}, {p.city}</p>
                        <p>Type: {p.property_type}</p>
                        <p>Bedrooms: {p.bedrooms}</p>
                        <p>Area: {p.area}</p>
                        <div className="card-buttons">
                            {!p.sold && <button className="btn success" onClick={() => handleMarkSold(p.property_id)}>Mark as Sold</button>}
                            <button className="btn primary" onClick={() => handleEditProperty(p)}>Edit</button>
                            <button className="btn error" onClick={() => handleDeleteProperty(p.property_id)}>Delete</button>
                        </div>
                        {p.sold && <span className="sold-label">SOLD</span>}
                    </div>
                )) : <p>No properties added yet.</p>}
            </div>
        </div>
    );
};

export default PropertyManager;
