import React, { useEffect, useState } from "react";
import { FaFolder, FaStar, FaUser } from "react-icons/fa";
import axios from "axios";
const token = process.env.REACT_APP_GITHUB_TOKEN;

function GithubCard() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    const fetchProfile = async () => {
      setLoading(true);
      try {
        const response = await axios.get(
          "https://api.github.com/users/HoussemEddineChaouch",
          {
            headers: {
              Authorization: `token ${token} `,
            },
          }
        );
        console.log(response.data);
        setProfile(response.data);
      } catch (error) {
        console.error("Error fetching profile:", error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  if (loading) return <div>Loading...</div>;
  if (!profile) return null;

  return (
    <div className="mt-14 flex items-center justify-center font-poppins">
      <div>
        <div className="flex items-center gap-4">
          <img src={profile?.avatar_url} alt="user-profile" className="w-32" />
          <div className="text-left space-y-4">
            <div>
              <div className="flex items-center gap-4">
                <h1 className="font-bold text-lg">{profile.name}</h1>
                <p className="text-sm opacity-70">@{profile.login}</p>
              </div>
              {profile.bio && (
                <p className="text-sm opacity-60 mt-1 max-w-[600px]">
                  {profile.bio}
                </p>
              )}
            </div>
            <div className="space-x-4">
              <a
                href={profile.html_url}
                target="_blank"
                rel="noopener noreferrer"
              >
                <button className="border border-gray-900 py-2 px-6 hover:bg-gray-900 hover:text-white transition">
                  Follow
                </button>
              </a>
              <a href="mailto:chaouch.eddinehoussem@gmail.com">
                <button className="border border-gray-900 py-2 px-6 hover:bg-gray-900 hover:text-white transition">
                  Message
                </button>
              </a>
            </div>
          </div>
        </div>
        <hr className="border mt-4" />
        <div className="flex items-center gap-4 mt-4">
          <div className="bg-gray-900 text-white space-y-2 p-4 w-1/3 text-left">
            <div className="flex items-center gap-2">
              <FaFolder fontSize={20} />
              <span className="text-sm">{profile.public_repos}</span>
            </div>
            <h1 className="opacity-40 font-light text-sm"> Repositories</h1>
          </div>
          <div className="bg-gray-900 text-white p-4 space-y-2 w-1/3 text-left">
            <div className="flex items-center gap-2">
              <FaUser fontSize={20} />
              <span className="text-sm">{profile?.followers}</span>
            </div>
            <h1 className="opacity-40 font-light text-sm"> Followers</h1>
          </div>
          <div className="bg-gray-900 text-white p-4 space-y-2 w-1/3 text-left">
            <div className="flex items-center gap-2">
              <FaStar fontSize={20} />
              <span className="text-sm">{profile?.public_gists}</span>
            </div>
            <h1 className="opacity-40 font-light text-sm"> Stars</h1>
          </div>
        </div>
      </div>
    </div>
  );
}

export default GithubCard;
