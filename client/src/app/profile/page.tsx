import type {Metadata} from "next";
import ProfileView from "./profileView";

export const metadata: Metadata = {
  title: "Profil | dsa.uz",
  // Private page: everything on it belongs to the logged-in user.
  robots: {index: false},
};

const ProfilePage = () => <ProfileView />;

export default ProfilePage;
