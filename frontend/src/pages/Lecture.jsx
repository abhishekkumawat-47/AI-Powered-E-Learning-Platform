import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { server } from "../main";
import toast from "react-hot-toast";
import Loading from "../components/Loading";
import DoubtChat from "../components/DoubtAi";

const Lecture = ({ user }) => {
  const [lectures, setLectures] = useState([]);
  const [lecture, setLecture] = useState(null);
  const [loading, setLoading] = useState(true);
  const [lecLoading, setLecLoading] = useState(false);
  const [show, setShow] = useState(false);
  const params = useParams();
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [video, setvideo] = useState("");
  const [videoPrev, setVideoPrev] = useState("");
  const [btnLoading, setBtnLoading] = useState(false);
  const [completed, setCompleted] = useState("");
  const [completedLec, setCompletedLec] = useState("");
  const [lecLength, setLecLength] = useState("");
  const [progress, setProgress] = useState([]);

  if (
    user &&
    user.role !== "admin" &&
    user.role !== "superadmin" &&
    !user.subscription.includes(params.id)
  ) {
    return navigate("/");
  }

  async function fetchLectures() {
    try {
      setLoading(true);
      const { data } = await axios.get(`${server}/user/lectures/${params.id}`, {
        headers: {
          token: localStorage.getItem("token"),
        },
      });
      setLectures(data.lectures || []);
      setLoading(false);
    } catch (error) {
      console.log(error);
      setLoading(false);
      toast.error("Failed to fetch lectures");
    }
  }

  async function fetchLecture(id) {
    setLecLoading(true);
    try {
      const { data } = await axios.get(`${server}/user/lecture/${id}`, {
        headers: {
          token: localStorage.getItem("token"),
        },
      });
      setLecture(data.lecture || null);
      setLecLoading(false);
    } catch (error) {
      console.log(error);
      setLecLoading(false);
      toast.error("Failed to fetch lecture");
    }
  }

  const changeVideoHandler = (e) => {
    const file = e.target.files[0];
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onloadend = () => {
      setVideoPrev(reader.result);
      setvideo(file);
    };
  };

  const submitHandler = async (e) => {
    setBtnLoading(true);
    e.preventDefault();
    const myForm = new FormData();
    myForm.append("title", title);
    myForm.append("description", description);
    myForm.append("file", video);

    try {
      const { data } = await axios.post(
        `${server}/user/course/${params.id}`,
        myForm,
        {
          headers: {
            token: localStorage.getItem("token"),
          },
        }
      );
      toast.success(data.message);
      setBtnLoading(false);
      setShow(false);
      fetchLectures();
      setTitle("");
      setDescription("");
      setvideo("");
      setVideoPrev("");
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to add lecture");
      setBtnLoading(false);
    }
  };

  const deleteHandler = async (id) => {
    if (confirm("Are you sure you want to delete this lecture")) {
      try {
        const { data } = await axios.delete(`${server}/user/lecture/${id}`, {
          headers: {
            token: localStorage.getItem("token"),
          },
        });
        toast.success(data.message);
        await fetchLectures();
        window.location.reload();
      } catch (error) {
        toast.error(
          error.response?.data?.message || "Failed to delete lecture"
        );
      }
    }
  };


  async function fetchProgress() {
    try {
      if(user && (user.role === "admin" || user.role === "superadmin")){
        return;
      }
      const response = await axios.get(
        `${server}/user/progress?course=${params.id}`,
        {
          headers: {
            token: localStorage.getItem("token"),
          },
        }
      );

     const {data} = response.data;

     setCompleted(data.courseProgressPercentage);
     setCompletedLec(data.completedLectures);
     setLecLength(data.totalLectures);
     setProgress([data.progress]);


    } catch (error) {
      console.log(error);

    }
  }

  const addProgress = async (id) => {
    try {
      if(user && (user.role === "admin" || user.role === "superadmin")){
        return;
      }
      const { data } = await axios.post(
        `${server}/user/progress?course=${params.id}&lectureId=${id}`,
        {},
        {
          headers: {
            token: localStorage.getItem("token"),
          },
        }
      );
      //console.log(data.message);
      fetchProgress();
    } catch (error) {
      console.log(error.message);
    }
  };

  useEffect(() => {
    fetchLectures();
    fetchProgress();
  }, []);

  return (
    <>
      {loading ? (
        <Loading />
      ) : (
        <div className="min-h-screen bg-gray-100 py-28">
          
            {user && (user.role === "admin" || user.role === "superadmin") ? (
              <br />
            ) : (
              <div className="bg-white shadow-lg rounded-xl p-6 mx-auto max-w-4xl mb-8">
              <div className="flex items-center gap-4">
              <div className="text-sm text-gray-600 font-medium">
                Lecture completed - {completedLec ? completedLec : "0"} out of {lecLength ? lecLength : "0"}
              </div>
              <div className="flex-1">
                <div className="w-full bg-gray-200 rounded-full h-2.5">
                  <div
                    className="bg-blue-600 h-2.5 rounded-full transition-all duration-300 ease-in-out"
                    style={{ width: `${completed ? completed : "0"}%` }}
                  />
                </div>
              </div>
              <div className="text-sm font-bold text-blue-600">
                {completed ? completed : "0"}%
              </div>
              </div>
              </div>
            )}
            
          
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                {lecLoading ? (
                  <Loading />
                ) : (
                  <div className="bg-white rounded-xl shadow-lg p-6">
                    {lecture && lecture.video ? (
                      <>
                        <div className="mb-6">
                          <video
                            src={`${server}/${lecture.video}`}
                            className="w-full rounded-lg shadow-md"
                            controls
                            controlsList="nodownload noremoteplayback"
                            disablePictureInPicture
                            disableRemotePlayback
                            autoPlay
                            onEnded={() => addProgress(lecture._id)}
                          />
                        </div>
                        <h1 className="text-3xl font-bold text-black mb-3">
                          {lecture.title}
                        </h1>
                        <p className="text-gray-600 text-lg">
                          {lecture.description}
                        </p>
                      </>
                    ) : (
                      <h1 className="text-2xl text-gray-600 text-center py-12">
                        Please Select a Lecture
                      </h1>
                    )}
                  </div>
                )}
              </div>
              <div className="bg-white rounded-xl shadow-lg p-6">
                {user &&
                  (user.role === "admin" || user.role === "superadmin") && (
                    <button
                      onClick={() => setShow(!show)}
                      className="w-full mb-6 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-lg transition-colors duration-300"
                    >
                      {show ? "Close" : "Add Lecture +"}
                    </button>
                  )}

                {show && (
                  <div className="mb-6 space-y-4 text-black">
                    <h2 className="md:text-xl  text-lg font-semibold text-black">
                      Add Lecture
                    </h2>
                    <form onSubmit={submitHandler} className="space-y-4">
                      <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="Title"
                        className="w-full md:px-3 md:py-2 py-1 px-2 border rounded-md"
                        required
                      />
                      <input
                        type="text"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder="Description"
                        className="w-full md:px-3 md:py-2 py-1 px-2 border rounded-md"
                        required
                      />
                      <input
                        type="file"
                        onChange={changeVideoHandler}
                        className="w-full md:px-3 md:py-2 py-1 px-2 border rounded-md"
                        accept="video/*"
                        required
                      />
                      {videoPrev && (
                        <video
                          src={videoPrev}
                          controls
                          controlsList="nodownload noremoteplayback"
                          disablePictureInPicture
                          className="w-full rounded-lg"
                        />
                      )}
                      <button
                        disabled={btnLoading}
                        type="submit"
                        className="w-full bg-green-500 hover:bg-green-600 text-white font-bold  md:py-2 md:px-4 py-1 px-2 rounded-lg transition-colors duration-300"
                      >
                        {btnLoading ? "Adding..." : "Add"}
                      </button>
                    </form>
                  </div>
                )}
                <div className="space-y-4">
                  {lectures && lectures.length > 0 ? (
                    lectures.map((lec, index) => (
                      <div key={lec._id} className="space-y-2">
                        <div
                          onClick={() => fetchLecture(lec._id)}
                          className={`md:p-3 p-2 rounded-lg cursor-pointer bg-gray-600 transition-all duration-300 ${
                            lecture?._id === lec._id
                              ? "bg-gray-600"
                              : "hover:bg-gray-700"
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-medium">
                              {index + 1}. {lec.title}
                            </span>
                          </div>
                        </div>
                        {user &&
                          (user.role === "admin" ||
                            user.role === "superadmin") && (
                            <button
                              onClick={() => deleteHandler(lec._id)}
                              className="w-full bg-red-500 hover:bg-red-600 cursor-pointer text-white font-bold md:py-2 md:px-4 py-1 px-2 rounded-lg transition-colors duration-300"
                            >
                              Delete
                            </button>
                          )}
                      </div>
                    ))
                  ) : (
                    <p className="text-center text-gray-500">
                      No lectures available
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

)}
     {lecture && lecture.video ? (
      <DoubtChat lectureId={params.id}/>
     ):(
      <div className="">
  
      </div>
     )} 

      
    </>
  );
};

export default Lecture;
