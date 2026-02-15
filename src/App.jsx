import "./App.css";
import heroImage from "./assets/hero.png";

function App() {
    const artistUrl =
        "https://open.spotify.com/intl-id/artist/3veWdM9GvF35XxTWzhZGKe";
    const albumUrl =
        "https://open.spotify.com/intl-id/album/0h7Oa29y2Aphpx3Rc5X03u";
    const albumTitle = "Unspoken Love";
    const albumCoverUrl =
        "https://i.scdn.co/image/ab67616d0000b273a84c572d5b9cbd3ec4a3ee32";
    const instagramUrl = "https://www.instagram.com/koo_nam_/";

    return (
        <div className='page'>
            <nav className='nav'>
                <div className='nav-links'>
                    <a href={artistUrl} target='_blank' rel='noreferrer'>
                        Spotify
                    </a>
                </div>
            </nav>

            <main className='content'>
                <section className='hero-image' aria-label='Koo Nam hero image'>
                    <img
                        className='hero-photo'
                        src={heroImage}
                        alt=''
                        aria-hidden='true'
                    />
                    <div className='hero-title'>KOO NAM</div>
                </section>

                <section className='hero'>
                    <p className='subtitle'>Jump straight to the music.</p>
                    <div className='actions'>
                        <a
                            className='btn primary'
                            href={artistUrl}
                            target='_blank'
                            rel='noreferrer'
                        >
                            Open Artist
                        </a>
                        <a
                            className='btn ghost'
                            href={albumUrl}
                            target='_blank'
                            rel='noreferrer'
                        >
                            Featured Release
                        </a>
                    </div>
                </section>

                <section className='details'>
                    <div className='album-card'>
                        <div className='album-art'>
                            <img
                                src={albumCoverUrl}
                                alt={`${albumTitle} cover`}
                            />
                        </div>
                        <div className='album-copy'>
                            <h2>New Release</h2>
                            <p>{albumTitle}</p>
                            <a
                                className='text-link'
                                href={albumUrl}
                                target='_blank'
                                rel='noreferrer'
                            >
                                Listen on Spotify
                            </a>
                        </div>
                    </div>
                </section>
            </main>

            <footer className='footer'>
                <div className='footer-info'>
                    <p className='footer-name'>Ryandrie Satria</p>
                    <a
                        className='footer-email'
                        href='mailto:mryandriesatriad@gmail.com'
                    >
                        mryandriesatriad@gmail.com
                    </a>
                </div>
                <div className='footer-actions'>
                    <a
                        className='icon-link'
                        href={instagramUrl}
                        target='_blank'
                        rel='noreferrer'
                        aria-label='Instagram'
                    >
                        <svg
                            viewBox='0 0 24 24'
                            aria-hidden='true'
                            focusable='false'
                        >
                            <path d='M16.8 3H7.2A4.2 4.2 0 0 0 3 7.2v9.6A4.2 4.2 0 0 0 7.2 21h9.6a4.2 4.2 0 0 0 4.2-4.2V7.2A4.2 4.2 0 0 0 16.8 3Zm2.2 13.8a2.2 2.2 0 0 1-2.2 2.2H7.2A2.2 2.2 0 0 1 5 16.8V7.2A2.2 2.2 0 0 1 7.2 5h9.6A2.2 2.2 0 0 1 19 7.2ZM12 7.3A4.7 4.7 0 1 0 16.7 12 4.7 4.7 0 0 0 12 7.3Zm0 7.4A2.7 2.7 0 1 1 14.7 12 2.7 2.7 0 0 1 12 14.7Zm4.9-8.1a1.1 1.1 0 1 1-1.1-1.1 1.1 1.1 0 0 1 1.1 1.1Z' />
                        </svg>
                    </a>
                    <a
                        className='icon-link'
                        href={artistUrl}
                        target='_blank'
                        rel='noreferrer'
                        aria-label='Spotify'
                    >
                        <svg
                            viewBox='0 0 24 24'
                            aria-hidden='true'
                            focusable='false'
                        >
                            <path d='M12 2a10 10 0 1 0 10 10A10.01 10.01 0 0 0 12 2Zm4.6 14.5a.8.8 0 0 1-1.1.3 8.2 8.2 0 0 0-5-1.5 8.4 8.4 0 0 0-3 .5.8.8 0 1 1-.5-1.5 10 10 0 0 1 3.5-.6 9.9 9.9 0 0 1 5.9 1.8.8.8 0 0 1 .2 1.1Zm1.2-2.6a1 1 0 0 1-1.4.3 10.4 10.4 0 0 0-5.8-1.8 10.7 10.7 0 0 0-3.6.6 1 1 0 1 1-.6-1.9 12.6 12.6 0 0 1 4.2-.7 12.3 12.3 0 0 1 6.9 2.1 1 1 0 0 1 .3 1.4Zm.1-2.8a1.2 1.2 0 0 1-1.6.5A12.8 12.8 0 0 0 12 8.7a13.2 13.2 0 0 0-4.6.7 1.2 1.2 0 0 1-.7-2.2 15.4 15.4 0 0 1 5.3-.8 15 15 0 0 1 7.4 1.9 1.2 1.2 0 0 1 .5 1.8Z' />
                        </svg>
                    </a>
                </div>
            </footer>
        </div>
    );
}

export default App;
