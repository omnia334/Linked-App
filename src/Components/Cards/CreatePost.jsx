import { Button } from "@heroui/react";
import  { useState } from "react";
import { createPostApi, updatePostApi } from "../../Services/getDetailsPage";

export default function CreatePost({ callback ,post ,isUpdating ,setIsUpdating}) {
  const [PostBody, setPostBody] = useState(post?.body ?? '');
  const [image, setImage] = useState(post?.image ?? '');
  const [imageUrl, setImageUrl] = useState('');
  const [loading, setLoading] = useState(false);

  function handelImage(e) {
    setImage(e.target.files[0]);
    setImageUrl(URL.createObjectURL(e.target.files[0]));
    e.target.value = "";
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData();
    PostBody && formData.append("body", PostBody);
    image && formData.append("image", image);

    let response
    if(isUpdating){
      response = await updatePostApi(formData,post.id)
      setIsUpdating(false)

    }else{
    response = await createPostApi(formData);

    }
    if (response.message) {
      setPostBody("");
      setImageUrl("");
      await callback();
    }
    setLoading(false);
  }

    
  return (
    <>
      <div className="bg-white rounded-md shadow-md py-3 px-3 my-5 overflow-hidden">
        <form onSubmit={handleSubmit}>
          <textarea
            placeholder="Create Post, What's In Your Mind?"
            className="border w-full p-4 rounded-md bg-gray-100 resize-none"
            rows={4}
            value={PostBody}
            onChange={(e) => setPostBody(e.target.value)}
            name=""
            id=""
          ></textarea>
          {imageUrl && (
            <div className="relative">
              <img src={imageUrl} className="w-full" alt="" />
              <svg
                onClick={() => setImageUrl("")}
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="size-6 absolute top-4 end-4 cursor-pointer"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18 18 6M6 6l12 12"
                />
              </svg>
            </div>
          )}

          <div className="flex justify-between items-center">
            <label className="cursor-pointer hover:text-blue-500 flex items-center gap-1">
              <input
                onChange={handelImage}
                type="file"
                id=""
                className="border hidden "
              />
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="size-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 0 0 1.5-1.5V6a1.5 1.5 0 0 0-1.5-1.5H3.75A1.5 1.5 0 0 0 2.25 6v12a1.5 1.5 0 0 0 1.5 1.5Zm10.5-11.25h.008v.008h-.008V8.25Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z"
                />
              </svg>

              <span>Image</span>
            </label>
            { isUpdating && <Button onPress={()=> setIsUpdating(false)} color="default">Cancel
            </Button>}
            <Button type="submit" isLoading={loading} color="primary">Post
            </Button>
          </div>
        </form>
      </div>
</>
);
}
