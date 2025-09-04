import Image from 'next/image';
import React from 'react';
import styles from './Footer.module.css';

const Footer: React.FC = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles['footer-content']}>
        <div className={styles['social-media']}>
          <h2>Follow us on:</h2>
          <div className={styles['social-icons']}>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
              <Image
                src="/picture-source/facebook.webp"
                alt="facebook"
                width={32}
                height={32}
              />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
              <Image
                src="/picture-source/instagram.webp"
                alt="instagram"
                width={32}
                height={32}
              />
            </a>
            <a href="https://youtube.com" target="_blank" rel="noopener noreferrer">
              <Image
                src="/picture-source/youtube.webp"
                alt="youtube"
                width={32}
                height={32}
              />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
              <Image
                src="/picture-source/linkedin.webp"
                alt="linkedin"
                width={32}
                height={32}
              />
            </a>
          </div>
        </div>

        <div className={styles['website-link']}>
          <a href="/aboutus">About Us</a>
        </div>
      </div>

      <div className={styles['footer-links']}>
        <div className={styles['footer-section']}>
          <h3>Top companies</h3>
          <ul>
            <li><a href="/company-trips/682f4619880f963e56a816bf">Blue</a></li>
            <li><a href="/company-trips/68358f766cb4ccf7caa39ed2">Steppe</a></li>
            <li><a href="/company-trips/68358fcf6cb4ccf7caa39ed4">Juulchin</a></li>
          </ul>
        </div>

        <div className={styles['footer-section']}>
          <h3>Top trips</h3>
          <ul>
            <li><a href="/trips/68331c336cb4ccf7caa39e9f">Trip-North</a></li>
            <li><a href="/trips/68331c336cb4ccf7caa39ea6">South trip</a></li>
            <li><a href="/trips/68331c336cb4ccf7caa39ea4">South big</a></li>
          </ul>
        </div>

        <div className={styles['footer-section']}>
          <h3>Top attractions</h3>
          <ul>
            <li><a href="/attractions">Mongolian attractions</a></li>
            <li><a href="/attractions">Mongolian places</a></li>
            <li><a href="/attractions">Mongolian nature</a></li>
          </ul>
        </div>
        </div>
      <div className={styles['end-section']}> <p>Copyright 2025 © TravelNest. All rights reserved.</p></div>
    </footer>
  );
};

export default Footer;
