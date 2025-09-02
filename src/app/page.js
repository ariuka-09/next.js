import Image from "next/image";
import { Youtubevid } from "./components/Video";
export default function Home() {
  return new Array(10).fill(0).map((el, index) => {
    return <Youtubevid key={index} />;
  });
}
