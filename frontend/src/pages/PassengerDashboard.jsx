import Navbar from "../components/Navbar/Navbar";
import WelcomeCard from "../sections/WelcomeCard/WelcomeCard";
import SearchBus from "../sections/SearchBus/SearchBus";
import ActiveBus from "../sections/ActiveBus/ActiveBus";
import NearbyBuses from "../sections/NearbyBuses/NearbyBuses";
import RecentSearches from "../sections/RecentSearches/RecentSearches";

function PassengerDashboard() {
  return (
    <>
      <Navbar />

      <WelcomeCard />
      <SearchBus />
      <ActiveBus />
      <NearbyBuses />
      <RecentSearches />
    </>
  );
}

export default PassengerDashboard;