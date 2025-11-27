export default function Playlist({ playlist, playSong, removeSong }) {
    return (
        <div className="playlist-container">
            <h3 className="playlist-title">Your Playlist</h3>

            {playlist.length === 0 && (
                <p className="empty-text">Your playlist is empty.</p>
            )}

            <ul className="playlist-list">
                {playlist.map((track) => (
                    <li key={track.id} className="playlist-item">
                        <img
                            src={track.album.images[2].url}
                            alt=""
                            className="playlist-thumb"
                        />

                        <div className="playlist-info">
                            <h6>{track.name}</h6>
                            <p>{track.artists[0].name}</p>
                        </div>

                        <button className="play-btn" onClick={() => playSong(track)}>
                            Play
                        </button>

                        <button className="remove-btn" onClick={() => removeSong(track)}>
                            ✕
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
}
