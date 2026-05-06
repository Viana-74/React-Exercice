import styles from "./page.module.css";
import VideoModule from "./components/VideoModule";

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <VideoModule />
      </main>
    </div>
  );
}
