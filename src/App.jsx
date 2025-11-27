import React, { useState, useEffect } from "react";
import "./App.css";
import { TailSpin } from "react-loader-spinner";
import Playlist from "./Components/playlists";

function App() {
  const [tracks, setTracks] = useState([]);
  const [selectedPreview, setSelectedPreview] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [playlist, setPlaylist] = useState([]);
  const [tracksong, settracksong] = useState(null);
  const [keyword, setkeyword] = useState({ search: "" });

  const getTracks = async () => {
    setLoading(true);
    setError(null);
    const searchTerm = keyword.search.trim() === "" ? "Trending" : keyword.search;
    try {
      const data = await fetch(
        `https://v1.nocodeapi.com/sokdnfos/spotify/dcyljSDALAoHOale/search?q=${searchTerm}&type=track`
      );
      const fetched = await data.json();
      if (fetched.tracks && fetched.tracks.items.length > 0) {
        setTracks(fetched.tracks.items);
      } else {
        setTracks([]);
        setError("No tracks found");
      }
    } catch (err) {
      setError("Failed to fetch tracks");
    } finally {
      setLoading(false);
    }
  };

  const loadCategory = async (CategoryName) => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetch(
        `https://v1.nocodeapi.com/sokdnfos/spotify/dcyljSDALAoHOale/search?q=${CategoryName}&type=track`
      );
      const fetched = await data.json();
      if (fetched.tracks && fetched.tracks.items.length > 0) {
        setTracks(fetched.tracks.items);
      } else {
        setTracks([]);
        setError("No tracks found");
      }
    } catch (err) {
      setError("Failed to fetch tracks");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getTracks();
  }, []);

  const handlechange = (e) => {
    const { name, value } = e.target;
    setkeyword((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const songPlayer = (previewURL) => {
    if (!previewURL) {
      alert("No audio preview available for this song.");
      return;
    }
    setSelectedPreview(previewURL);
  };

  const addToPlaylist = (track) => {
    const exist = playlist.some((item) => item.id === track.id);
    if (exist) return alert("Song already in Playlist!");
    setPlaylist([...playlist, track]);
    alert("Song Added to Playlist! Scroll down to view it.");
  };

  const removeSong = (track) => {
    const removed = playlist.filter((item) => item.id !== track.id);
    setPlaylist([...removed]);
  };

  return (
    <>
      <nav className="navbar navbar-expand-lg bg-body-tertiary">
        <div className="container-fluid">
          <a className="navbar-brand" href="#">
            Cyber Music
          </a>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
          >
            <span className="navbar-toggler-icon" />
          </button>
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <input
              value={keyword.search}
              onChange={handlechange}
              name="search"
              className="form-control me-2 w-75"
              type="search"
              placeholder="Search"
            />
            <button onClick={getTracks} className="btn btn-outline-success">
              Search
            </button>
          </div>
        </div>
      </nav>

      <div className="category-bar d-flex gap-3 mt-3 justify-content-center align-items-center">
        <button className="btn btn-warning" onClick={() => loadCategory("top hits")}>Top Hits</button>
        <button className="btn btn-warning" onClick={() => loadCategory("trending")}>Trending</button>
        <button className="btn btn-warning" onClick={() => loadCategory("pakistani songs")}>Pakistani</button>
        <button className="btn btn-warning" onClick={() => loadCategory("bollywood")}>Bollywood</button>
        <button className="btn btn-warning" onClick={() => loadCategory("lofi music")}>Lo-Fi</button>
        <button className="btn btn-warning" onClick={() => loadCategory("Islamic Naat")}>Naat Shareef</button>
        <button className="btn btn-warning" onClick={() => loadCategory("Islamic Hamd")}>Hamd</button>
      </div>

      <div className="container mt-4">
        {loading && (
          <div className="d-flex justify-content-center mt-5">
            <TailSpin height="80" width="80" color="#007e82ff" />
          </div>
        )}

        {!loading && error && (
          <p className="text-center text-danger mt-4">{error}</p>
        )}

        {!loading && tracks.length > 0 && (
          <div className="row">
            {tracks.map((track) => (
              <div className="col-md-3 mb-4" key={track.id}>
                <div className="card shadow-sm">
                  <img
                    src={track.album.images[0].url}
                    className="card-img-top"
                    alt={track.name}
                  />
                  <div className="card-body text-center">
                    <h6 className="fw-bold">{track.name}</h6>
                    <p className="text-muted">{track.artists[0].name}</p>

                    <button
                      className="btn btn-success mb-2"
                      onClick={() => songPlayer(track.preview_url)}
                    >
                      Play
                    </button>

                    <button
                      className="btn btn-primary"
                      onClick={() => addToPlaylist(track)}
                    >
                      + Add to Playlist
                    </button>

                    {selectedPreview === track.preview_url && (
                      <div className="audio-box mt-2">
                        <button
                          className="close-audio-btn"
                          onClick={() => setSelectedPreview(false)}
                        >
                          ×
                        </button>

                        
                        <div className="audio-controls">
                          <audio
                            id={`audio-${track.id}`}
                            controls
                            autoPlay
                            src={track.preview_url}
                            style={{ width: "100%" }}
                          />

                          
                          <button
                            className="btn btn-sm btn-dark mt-2"
                            onClick={() => {
                              const audio = document.getElementById(`audio-${track.id}`);
                              audio.currentTime = Math.min(audio.duration, audio.currentTime + 10);
                            }}
                          >
                            ⏭ Skip +10s
                          </button>

                          
                          <button
                            className="btn btn-sm btn-secondary mt-2 ms-2"
                            onClick={() => {
                              const audio = document.getElementById(`audio-${track.id}`);
                              audio.playbackRate = 1.5;
                              alert("Fast Forward ON (1.5x Speed)");
                            }}
                          >
                             Fast Forward
                          </button>
                        </div>
                        
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        <Playlist
          playlist={playlist}
          playSong={(track) => songPlayer(track.preview_url)}
          removeSong={removeSong}
        />
      </div>
    </>
  );
}

export default App;
