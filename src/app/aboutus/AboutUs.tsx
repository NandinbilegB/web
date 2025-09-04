import React from 'react';
import Header from '@/app/component/Header/Header';
import Footer from '@/app/component/Footer/Footer';
import styles from './AboutUs.module.css';

const AboutUs: React.FC = () => {
    return (
        <div>
            <Header />
            <section className={styles.imageTextSections}>
                <div className={styles.imageTextContainer}>
                    <div className={styles.imageSide}>
                        <img src="/public/image 23.png" alt="Create your trip" />
                    </div>
                    <div className={styles.textSide}>
                        <h2>Welcome to TravelNest</h2>
                        <p>Welcome to TravelNest, your gateway to discovering the captivating landscapes, rich cultural heritage, and one-of-a-kind adventures that Mongolia has to offer.</p>
                        <p>Established in 2000, Visit Mongolia has been a leader in providing exceptional and personalized travel experiences for travelers from around the world.</p>
                        <p>With over two decades of experience, we pride ourselves on delivering tours that are tailored to meet the diverse interests and preferences of our clients.</p>
                    </div>
                </div>
                <div className={`${styles.imageTextContainer} ${styles.reverse}`}>
                    <div className={styles.imageSide}>
                        <img src="/public/image 24.png" alt="Discover trips" />
                    </div>
                    <div className={styles.textSide}>
                        <h2>Explore our travel services</h2>
                        <p>Luxury Tours: Enjoy the best of Mongolia in comfort and style with premium accommodations and exclusive experiences.</p>
                        <p>Short Tours: Ideal for travelers with limited time, our short tours showcase the highlights of Mongolia.</p>
                        <p>Festivals and Cultural Events: Experience Mongolia’s vibrant festivals including Naadam and Golden Eagle Festival.</p>
                    </div>
                </div>
                <div className={styles.imageTextContainer}>
                    <div className={styles.imageSide}>
                        <img src="/public/image 25.png" alt="Our support services" />
                    </div>
                    <div className={styles.textSide}>
                        <h2>Our Full-time Support Services</h2>
                        <p>Airport Meet and Greet Services for a smooth arrival.</p>
                        <p>Hotel Transfers and Transportation for a seamless journey.</p>
                        <p>Hospitality Desk and Guest Assistance to support your travel needs.</p>
                    </div>
                </div>
                <div className={`${styles.imageTextContainer} ${styles.reverse}`}>
                    <div className={styles.imageSide}>
                        <img src="/public/image 26.png" alt="Our team" />
                    </div>
                    <div className={styles.textSide}>
                        <h2>Meet the TravelNest Team</h2>
                        <p>At the core of TravelNest is our dedicated team of experienced travel professionals.</p>
                        <p>We are passionate about Mongolia and committed to providing the best possible travel experience.</p>
                        <p>We specialize in private, highly personalized tours that exceed expectations.</p>
                    </div>
                </div>
            </section>
            <Footer />
        </div>
    );
}

export default AboutUs;
