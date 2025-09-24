// src/components/ProfilePanel.jsx
import React, { useEffect, useState } from "react";

export default function ProfilePanel({ isOpen, profile, setProfile, onClose, onLogout }) {
  const empty = { name: "", email: "", phone: "", address: "", avatar: "" };
  const [editData, setEditData] = useState(profile ?? empty);
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    setEditData(profile ?? empty);
    setIsEditing(false);
  }, [profile, isOpen]);

  const handleChange = (e) => {
    const { id, value } = e.target;
    setEditData((p) => ({ ...p, [id]: value }));
  };

  const handleSave = () => {
    const updated = { ...editData };
    setProfile(updated);
    try {
      localStorage.setItem("profile", JSON.stringify(updated));
    } catch (e) {}
    setIsEditing(false);
    // keep panel open so user sees saved values; if you prefer close on save, call onClose();
  };

  const handleLogoutClick = () => {
    setProfile(null);
    try {
      localStorage.removeItem("profile");
    } catch (e) {}
    if (typeof onLogout === "function") onLogout();
    if (typeof onClose === "function") onClose();
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="tw-fixed tw-inset-0 tw-bg-black tw-bg-opacity-40 tw-z-40"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Panel */}
      <aside
        className={`tw-fixed tw-top-0 tw-right-0 tw-h-full tw-w-[320px] md:tw-w-[380px] tw-bg-[#0b0b0b] tw-text-white tw-z-50 tw-transform tw-transition-transform tw-duration-300 ${isOpen ? "tw-translate-x-0" : "tw-translate-x-full"}`}
        role="dialog"
        aria-modal="true"
      >
        <div className="tw-flex tw-justify-between tw-items-center tw-px-4 tw-py-3 tw-border-b tw-border-white/10">
          <h3 className="tw-text-lg tw-font-semibold">Profile</h3>
          <div className="tw-flex tw-gap-2">
            <button className="tw-text-white/80" onClick={onClose} aria-label="Close">✖</button>
          </div>
        </div>

        <div className="tw-p-4 tw-space-y-4 tw-overflow-auto tw-h-[calc(100%-120px)]">
          <div className="tw-flex tw-items-center tw-gap-3">
            <img
              src={editData.avatar || "https://randomuser.me/api/portraits/lego/1.jpg"}
              alt="avatar"
              className="tw-w-16 tw-h-16 tw-rounded-full tw-object-cover"
            />
            <div>
              {isEditing ? (
                <input id="name" value={editData.name || ""} onChange={handleChange} className="tw-bg-transparent tw-border-b tw-w-full tw-py-1" placeholder="Name" />
              ) : (
                <div className="tw-font-semibold tw-text-lg">{profile?.name || "Guest Customer"}</div>
              )}
              <div className="tw-text-sm tw-text-white/60">Customer</div>
            </div>
          </div>

          {!isEditing ? (
            <div className="tw-space-y-3">
              <div>
                <div className="tw-text-xs tw-text-white/60">Email</div>
                <div>{profile?.email || "-"}</div>
              </div>
              <div>
                <div className="tw-text-xs tw-text-white/60">Phone</div>
                <div>{profile?.phone || "-"}</div>
              </div>
              <div>
                <div className="tw-text-xs tw-text-white/60">Address</div>
                <div>{profile?.address || "-"}</div>
              </div>

              <div className="tw-flex tw-gap-2">
                <button onClick={() => setIsEditing(true)} className="tw-flex-1 tw-py-2 tw-rounded tw-bg-yellow-400 tw-text-black">Edit</button>
                <button onClick={handleLogoutClick} className="tw-flex-1 tw-py-2 tw-rounded tw-bg-red-600 tw-text-white">Logout</button>
              </div>
            </div>
          ) : (
            <div className="tw-space-y-3">
              <div>
                <label className="tw-text-xs tw-text-white/60">Name</label>
                <input id="name" value={editData.name || ""} onChange={handleChange} className="tw-w-full tw-p-2 tw-rounded tw-bg-white/5" />
              </div>
              <div>
                <label className="tw-text-xs tw-text-white/60">Email</label>
                <input id="email" type="email" value={editData.email || ""} onChange={handleChange} className="tw-w-full tw-p-2 tw-rounded tw-bg-white/5" />
              </div>
              <div>
                <label className="tw-text-xs tw-text-white/60">Phone</label>
                <input id="phone" value={editData.phone || ""} onChange={handleChange} className="tw-w-full tw-p-2 tw-rounded tw-bg-white/5" />
              </div>
              <div>
                <label className="tw-text-xs tw-text-white/60">Address</label>
                <textarea id="address" value={editData.address || ""} onChange={handleChange} className="tw-w-full tw-p-2 tw-rounded tw-bg-white/5" rows={3} />
              </div>
              <div>
                <label className="tw-text-xs tw-text-white/60">Avatar URL (optional)</label>
                <input id="avatar" value={editData.avatar || ""} onChange={handleChange} className="tw-w-full tw-p-2 tw-rounded tw-bg-white/5" />
              </div>

              <div className="tw-flex tw-gap-2">
                <button onClick={handleSave} className="tw-flex-1 tw-py-2 tw-rounded tw-bg-green-600">Save</button>
                <button onClick={() => { setIsEditing(false); setEditData(profile ?? empty); }} className="tw-flex-1 tw-py-2 tw-rounded tw-bg-gray-600">Cancel</button>
              </div>

              <button onClick={handleLogoutClick} className="tw-w-full tw-py-2 tw-rounded tw-bg-red-600">Logout</button>
            </div>
          )}
        </div>
      </aside>
    </>
  );
}
