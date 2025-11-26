"use client";
import React from "react";
import profileStore from "../data-store/profiles-store";
export default function ViewProfilePage() {
  const { profiles } = profileStore();
  return (
    <div>
        {profiles.map((profile) => (
                <div className="flex flex-col border m-4 p-4 bg-blue-50 rounded-lg" key={profile.email}>
                    <div className="flex flex-col border m-1 p-1 bg-blue-600 text-white rounded">Email: {profile.email}</div>
                    <div className="flex flex-col border m-4 p-4 bg-white">Name: {profile.name}</div>
                    <div className="flex flex-col border m-4 p-4 bg-white">Phone: {profile.phone}</div>
                    <div className="flex flex-col border m-4 p-4 bg-white">Place: {profile.place}</div>
                </div>
        ))}
    </div>
  );
}