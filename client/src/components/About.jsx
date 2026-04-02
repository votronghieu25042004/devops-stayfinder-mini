import React from 'react';

const About = ({ data }) => {
    return (
        <div style={{ padding: '20px', border: '1px solid #ccc', borderRadius: '8px', margin: '20px 0' }}>
            <h2>Thông tin sinh viên</h2>
            <p><strong>Họ tên:</strong> {data.name}</p>
            <p><strong>MSSV:</strong> {data.mssv}</p>
            <p><strong>Lớp:</strong> {data.class}</p>
            <p><strong>Ứng dụng:</strong> {data.appName}</p>
        </div>
    );
};

export default About;
