import "./ReaderProfile.css";
import ReaderLayout from "../../../layout/readers/ReaderLayout";
import { useEffect, useState } from "react";
import api from "../../../lib/axiosReader";
import { useAuth } from "../../../context/AuthContext";
import { toISODate } from "../../../lib/formDate";

function ReaderProfile() {
  const { user } = useAuth();
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");


  const [profile, setProfile] = useState({
    fullname: "",
    email: "",
    phone: "",
    dob: "",
    gender: "",
    compensation: 0,
    ban_to: null,
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        if (!user) return;

        const res = await api.get("/api/profile");
        console.log(res.data);
        setProfile(res.data);
        console.log(profile);
      } catch (err) {
        console.error("Load profile error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [user]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProfile((prev) => ({ ...prev, [name]: value }));
  };

  const handleUpdate = async () => {
    try {
      setError("");
      setMessage("");
      setSaving(true);

      await api.put("/api/profile/update", profile);

      setMessage("Profile updated successfully ");
    } catch (err) {
      setError("Failed to update profile. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <ReaderLayout>
        <p>Loading profile...</p>
      </ReaderLayout>
    );
  }

  return (
    <ReaderLayout>
      <h2 className="page-title">My Profile</h2>

      <div className="profile-wrapper">
        <div className="profile-card">

          <div className="profile-field">
            <label>Full name</label>
            <input
              type="text"
              name="fullname"
              value={profile.fullname}
              onChange={handleChange}
            />
          </div>

          <div className="profile-field">
            <label>Email</label>
            <input
              type="email"
              name="email"
              value={profile.email}
              onChange={handleChange}
            />
          </div>

          <div className="profile-field">
            <label>Phone number</label>
            <input
              type="text"
              name="phone"
              value={profile.phone || ""}
              onChange={handleChange}
            />
          </div>

          <div className="profile-field">
            <label>Date of birth</label>
            <input
              type="date"
              name="dob"
              value={toISODate(profile.dob)}
              onChange={handleChange}
            />
          </div>

          <div className="profile-field">
            <label>Gender</label>
            <select
              name="gender"
              value={profile.gender || ""}
              onChange={handleChange}
            >
              <option value="">Select gender</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div className="profile-field">
            <label>Compensation</label>
            <input
              type="text"
              value={`${profile.compensation} VND`}
              disabled
            />
          </div>

          <div className="profile-field">
            <label>Banned until</label>
            <input
              type="text"
              value={
                profile.ban_to
                  ? new Date(profile.ban_to).toLocaleDateString()
                  : "Not banned"
              }
              disabled
            />
          </div>
          {message && <p className="success-msg">{message}</p>}
          {error && <p className="error-msg">{error}</p>}
          <button
            className="primary-btn"
            onClick={handleUpdate}
            disabled={saving}
          >
            {saving ? "Saving..." : "Update Profile"}
          </button>

        </div>
      </div>
    </ReaderLayout>
  );
}

export default ReaderProfile;
