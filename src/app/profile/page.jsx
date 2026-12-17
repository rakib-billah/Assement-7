"use client";

import { useState, useEffect } from "react";
import { authClient } from "@/lib/auth-client";
import { User, Mail, Camera, Save } from "lucide-react";

const ProfilePage = () => {
  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [image, setImage] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  // User information load
  useEffect(() => {
    if (user) {
      setName(user.name || "");
      setEmail(user.email || "");
      setImage(user.image || "");
    }
  }, [user]);

  // Update Profile
  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    setMessage("");

    if (!user) {
      setMessage("Please sign in to update your profile.");
      return;
    }

    setLoading(true);

    try {
      // Update name and image
      const { error } = await authClient.updateUser({
        name,
        image,
      });

      if (error) throw new Error(error.message);

      // Update email if changed
      if (email.trim() !== user.email) {
        const { error: emailError } = await authClient.changeEmail({
          newEmail: email.trim(),
          callbackURL: "/profile",
        });

        if (emailError) {
          throw new Error(emailError.message);
        }

        setMessage("Email verification link sent to your new email.");
      } else {
        setMessage("Profile updated successfully!");
      }

      await authClient.getSession();
    } catch (error) {
      setMessage(error.message || "Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  // Loading
  if (isPending) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <span className="loading loading-spinner text-[#05893E]"></span>
      </div>
    );
  }

  return (
    <div className="flex min-h-[70vh] items-center justify-center px-4 py-10">
      {/* Profile Card */}
      <div className="w-full max-w-md rounded-2xl bg-base-200 p-5 sm:p-7">
        {/* Heading */}
        <div className="mb-6 text-center">
          <h1 className="text-2xl font-bold text-base-content">My Profile</h1>

          <p className="mt-1 text-sm text-base-content/60">
            Update your personal information
          </p>
        </div>

        <form onSubmit={handleUpdateProfile}>
          {/* Profile Image */}
          <div className="mb-5 flex flex-col items-center gap-3">
            <div className="avatar">
              <div className="w-20 rounded-full ring-2 ring-[#05893E] ring-offset-2 ring-offset-base-100">
                <img
                  src={image || "/default-avatar.png"}
                  alt="Profile"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="w-full">
              <label className="mb-2 flex items-center gap-2 text-sm font-semibold">
                <Camera size={16} />
                Profile Image URL
              </label>

              <input
                type="url"
                value={image}
                onChange={(e) => setImage(e.target.value)}
                placeholder="Enter image URL"
                className="input input-bordered input-sm w-full"
              />
            </div>
          </div>

          {/* Full Name */}
          <div className="mb-4">
            <label className="mb-2 flex items-center gap-2 text-sm font-semibold">
              <User size={16} />
              Full Name
            </label>

            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
              required
              className="input input-bordered input-sm w-full"
            />
          </div>

          {/* Email */}
          <div className="mb-5">
            <label className="mb-2 flex items-center gap-2 text-sm font-semibold">
              <Mail size={16} />
              Email Address
            </label>

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
              className="input input-bordered input-sm w-full"
            />
          </div>

          {/* Message */}
          {message && (
            <p className="mb-4 rounded-lg bg-base-100 p-3 text-center text-xs">
              {message}
            </p>
          )}

          {/* Update Button */}
          <button
            type="submit"
            disabled={loading}
            className="btn btn-sm w-full border-0 bg-[#05893E] text-white hover:bg-[#047532]"
          >
            {loading ? (
              <span className="loading loading-spinner loading-xs"></span>
            ) : (
              <>
                <Save size={16} />
                Update Profile
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ProfilePage;
