import octane_video from "../videos/apex-hero-medium-video-legend-octane.mp4"

function Video(){
    return(
        <section class="video">
            <video src={octane_video} autoPlay loop width="1920" muted>Sorry, your browser doesn't support embedded videos</video>
        </section>
    );
}

export default Video