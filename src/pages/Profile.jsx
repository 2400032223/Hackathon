import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { loadContribution, saveContribution } from "../utils/storage";

const Profile = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [text, setText] = useState("");

  useEffect(() => {
    if (!user) {
      navigate("/login");
    } else {
      setText(loadContribution());
    }
  }, [user, navigate]);

  if (!user) return null;

  const handleSave = () => {
    saveContribution(text);
  };

  return (
    <div className="container py-6 max-w-3xl space-y-4">
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-5 flex flex-col md:flex-row gap-4">
        <div className="flex-1">
          <h2 className="text-xl font-semibold text-slate-800 mb-1">
            My Profile
          </h2>
          <p className="text-xs text-slate-500 mb-3">
            This project helps Indian middle-class homeowners get{" "}
            <span className="font-semibold">personalized, affordable</span>{" "}
            property enhancement ideas.
          </p>

          {/* Display user details */}
          <div className="text-sm space-y-1">
            <p>
              <span className="font-medium">Name:</span> {user.name}
            </p>
            <p>
              <span className="font-medium">Email:</span> {user.email}
            </p>
            <p>
              <span className="font-medium">Gender:</span> {user.gender}
            </p>
            <p>
              <span className="font-medium">Phone:</span> {user.phone}
            </p>
            <p>
              <span className="font-medium">Place:</span> {user.place}
            </p>
            <p>
              <span className="font-medium">Address:</span> {user.address}
            </p>
            <p>
              <span className="font-medium">Role:</span> {user.role}
            </p>
          </div>
        </div>

        <div className="w-full md:w-44 h-28 rounded-3xl app-gradient flex items-center justify-center text-white text-[11px] font-semibold text-center shadow-lg">
          Home Upgrade Hub
          <br />
          Personalized Property Ideas
        </div>
      </div>

      {/* Individual contribution section */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-5">
        <label className="block text-xs text-slate-600 mb-1">
          My Individual Contribution (for Viva / Report)
        </label>
        <textarea
          rows={7}
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="w-full rounded-2xl border border-slate-300 px-3 py-2 text-sm mb-3"
          placeholder={`Example:
- Designed UI/UX for multi-colour gradient layout
- Implemented authentication with Context API + LocalStorage
- Built CRUD operations (Add, View, Edit, Delete ideas)
- Added Axios API call in Dashboard page
- Implemented LocalStorage for data persistence
- Added contribution page & controlled input`}
        />
        <button
          onClick={handleSave}
          className="px-4 py-2 text-xs rounded-2xl bg-sky-600 text-white font-medium hover:bg-sky-700"
        >
          Save Contribution
        </button>
      </div>
    </div>
  );
};

export default Profile;
