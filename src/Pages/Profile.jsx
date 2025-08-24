import React, { useEffect, useState } from "react";
import { Button, Input } from "@heroui/react";
import { getUserDataApi, changePassword, uploadProfilePhoto } from "../Services/AuthServices";
import { useNavigate } from "react-router-dom";
import { getUserPostsApi } from "../Services/PostService.jsx";
import CreatePost from "../Components/Cards/CreatePost.jsx";
import LoadingPost from "../Components/LoadingPost.jsx";
import PostCard from "../Components/PostCard.jsx";

export default function Profile() {
  const [user, setUser] = useState(null);
  const [posts, setPosts] = useState([]);
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [ProfilePhoto, setProfilePhoto] = useState('');
  let [loading ,setLoading] =useState(false)
  


  const navigate = useNavigate();
async function loadUserData() {
      setLoading(true)
      const response = await getUserDataApi();
      if (response.user) {
        setUser(response.user);
        setProfilePhoto(response.user.photo)
        loadUserPosts(response.user._id);
      }
      setLoading(false)
    }
  useEffect(() => {
    loadUserData();
  }, []);

  async function loadUserPosts(userId) {
      const response = await getUserPostsApi(userId);
      setPosts(response.posts || []);
    
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await changePassword(oldPassword, newPassword);
      setIsError(false);
      setMessage(res.message || "✅ Password changed successfully!");
      localStorage.removeItem("token");
      localStorage.removeItem("userData");
      setShowModal(false);
      navigate("/Login");
    } catch (err) {
      console.log(err);
      setIsError(true);
      setMessage(err.error || "❌ Old password is incorrect");
    }
  };

  const updateProfilePhoto = async () => {
    if (!selectedFile) return;
    const formData = new FormData();
    formData.append("photo", selectedFile);
      setIsUploading(true);
      const response = await uploadProfilePhoto(formData);
      setMessage("✅ Profile photo updated!");
      if(response.message){
        loadUserData()
      }
     else {
      setMessage("❌ Profile photo failed");
    } 
      setIsUploading(false);
    }
  

  return (
    <div className="p-6 max-w-3xl mx-auto relative">
      {user && (
        <div className="flex items-center gap-4 mb-6">
          <img
            src={ProfilePhoto || "https://via.placeholder.com/100"}
            alt="Profile"
            className="w-20 h-20 rounded-full border"
          />
          <h2 className="text-xl font-bold">{user.userName}</h2>
        </div>
      )}

      <Button color="primary" onPress={() => setShowModal(true)} className="mb-4">
        Change Password
      </Button>

      <div className="mt-4">
        <Input type="file" onChange={(e) => setSelectedFile(e.target.files[0])} />
        <Button
          className="mt-2"
          color="secondary"
          onPress={updateProfilePhoto}
          disabled={isUploading}
        >
          {isUploading ? "Uploading..." : "Upload Photo"}
        </Button>
      </div>

      <div>
          <div className='w-full mx-auto'>
            <CreatePost callback={loadUserPosts}/>
            {loading ? <LoadingPost/> : posts.map((post) => <PostCard key={post.id} post={post} commentLimit={1} callback={loadUserPosts}/>)}
      
      
      
          </div>
        </div>

      {showModal && (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-50 flex justify-center items-center">
          <div className="bg-white rounded-xl shadow-lg p-6 w-96 z-50">
            <h2 className="text-lg font-bold mb-4">Change Password</h2>
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="block text-sm">Old Password</label>
                <input
                  type="password"
                  value={oldPassword}
                  onChange={(e) => setOldPassword(e.target.value)}
                  required
                  className="w-full border px-3 py-2 rounded-lg"
                />
              </div>
              <div className="mb-3">
                <label className="block text-sm">New Password</label>
                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  required
                  className="w-full border px-3 py-2 rounded-lg"
                />
              </div>

              {message && (
                <p className={`mb-3 text-sm ${isError ? "text-red-500" : "text-green-600"}`}>
                  {message}
                </p>
              )}

              <div className="flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 border rounded-lg"
                >
                  Cancel
                </button>
                <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-lg">
                  Save
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
