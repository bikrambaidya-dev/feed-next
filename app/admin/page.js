import FeedForm from "../../components/FeedForm";

export const metadata = {
  title: "Admin – SyncUp",
};

export default function AdminPage() {
  return (
    <>
      <h1 className="page-title">Post a New Feed</h1>
      <FeedForm />
    </>
  );
}
