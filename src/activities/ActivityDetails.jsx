import { useNavigate, useParams } from "react-router";
import { getActivity, deleteActivity } from "../api/activities";
import { useAuth } from "../auth/AuthContext";
import { useEffect, useState } from "react";
export default function ActivityDetails() {
  const { activityId } = useParams();
  const { token, syncActivities } = useAuth();
  const [error, setError] = useState(null);
  const [selectedActivity, setSelectedActivity] = useState(null);
  const nav = useNavigate();
  async function tryGet(id) {
    setError(null);
    try {
      const activity = await getActivity(id);
      setSelectedActivity(activity);
    } catch (e) {
      setError(e.message);
    }
  }

  const tryDelete = async () => {
    setError(null);
    try {
      await deleteActivity(token, activityId);
      setSelectedActivity(null);
      nav("/activities");
    } catch (e) {
      setError(e.message);
    }
  };

  useEffect(() => {
    tryGet(activityId);
  }, []);

  return (
    selectedActivity && (
      <>
        <h2>{selectedActivity.name}</h2>
        <p>{selectedActivity.description}</p>
        <p>
          <i>{selectedActivity.creatorName}</i>
        </p>
        {token && <button onClick={tryDelete}>Delete</button>}
        {error && <p role="alert">{error}</p>}
      </>
    )
  );
}
