@extends('app')

@section('content')
    <nav class="pc-nav">
        <div class="pc-logo">MY<span>PROFILE</span></div>
        <div class="pc-nav-links" id="navLinks">
            <a href="#home">Home</a>
            <a href="#about">About</a>
        </div>
        <div class="pc-toggle" id="navToggle">
            <span></span><span></span><span></span>
        </div>
    </nav>

    <section id="home" class="pc-section-home">
        <div class="pc-card-container">
            <div class="pc-card-wrapper">
                <div class="pc-card">
                    <div class="pc-inside">
                        <div class="pc-details">
                            <h3>NAMA LU DI SINI</h3>
                            <p>CREATIVE DEVELOPER</p>
                        </div>
                        <div class="pc-avatar-content">
                             <img src="https://via.placeholder.com/300" class="avatar" alt="Avatar">
                        </div>
                        <div class="pc-user-info">
                            <div class="pc-user-details">
                                <span class="pc-handle">0812-3456-7890</span>
                            </div>
                            <button class="pc-contact-btn">Connect</button>
                        </div>
                    </div>
                    <div class="pc-shine"></div>
                    <div class="pc-glare"></div>
                </div>
            </div>
        </div>
    </section>

    <section id="about" class="pc-section-about">
        <div class="about-content">
            <h2 class="about-title">About <span>Me</span></h2>
            <div class="about-text">
                <p>Halo bray! Gue seorang Creative Developer yang hobi ngulik visual web biar tampil beda. Fokus gue ada di UI/UX yang interaktif.</p>
                <div class="about-info">
                    <div class="info-item"><strong>Location:</strong> Indonesia</div>
                    <div class="info-item"><strong>Skills:</strong> Laravel, CSS, JS</div>
                </div>
            </div>
        </div>
    </section>
@endsection