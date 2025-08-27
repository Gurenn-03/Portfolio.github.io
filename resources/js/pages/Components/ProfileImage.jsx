import React from 'react';

export default function ProfileImage() {
    return (
        <div className="relative w-64 h-64">
            <img
                src="/storage/profile-pic.jpg"
                alt="Profile"
                className="rounded-full w-full h-full object-cover shadow-lg"
                onError={(e) => {
                    e.target.src = '/storage/default-profile.jpg';
                    console.error('Failed to load profile image');
                }}
            />
        </div>
    );
}
