import React from 'react';
import ProfileCard from '../src/ProfileCard.jsx';
import { FaGithub, FaYoutube, FaFacebook } from "react-icons/fa";

function App() {
    // ข้อมูลโปรไฟล์ตัวอย่าง
    const sampleProfile = {
        name: "จักรภัทร พรมทา",
        studentId: "67543210013-8",
        major: "วิศวกรรมซอฟต์แวร์",
        year: 2,
        age: 19,
        gpa: 3.71,
        email: "chakkapat_pr67@live.rmutl.ac.th",
        hobbies: [
            "นอน",
            "เล่นเกม",
            "ดูหนัง",
            "ฟังเพลง",
            "อ่านหนังสือ"
        ],
        skills: [
            "JavaScript",
            "React.js",
            "HTML/CSS",
            "Python",
            "Git",
            "Node.js"
        ],
        socialLinks: [
            { platform: "GitHub", url: "https://github.com/ch4kkapatpr", icon: <FaGithub /> },
            { platform: "Youtube", url: "https://youtube.com/@ch4kkapatpr", icon: <FaYoutube /> },
            { platform: "Facebook", url: "https://facebook.com/ch4kkapatpr", icon: <FaFacebook /> }
        ]

    };

    return (
        <div style={{ 
            minHeight: '100vh', 
            background: 'linear-gradient(45deg, #f0f2f5 0%, #e8eaf6 100%)',
            padding: '20px'
        }}>
            <div style={{ textAlign: 'center', marginBottom: '30px' }}>
                <h1 style={{ 
                    color: '#333', 
                    fontSize: '32px',
                    margin: '20px 0'
                }}>
                    🎓 Personal Profile Card
                </h1>
                <p style={{ color: '#666', fontSize: '16px' }}>
                    Lab 3.1 - ทำความรู้จักกับ React.js และ JSX
                </p>
            </div>
            
            <ProfileCard profile={sampleProfile} />
        </div>
    );
}

export default App;