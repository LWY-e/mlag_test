import express from 'express';
const router = express.Router();
import nodemailer from 'nodemailer';
import 'dotenv/config';

// 문의사항 이메일 전송 라우트
router.post('/', async (req, res) => {
  const { name, company, phone, email, message, privacy_agree } = req.body;

  if (!name || !company || !phone || !email || !message || !privacy_agree) {
    return res.status(400).send('필수 정보가 누락되었습니다.');
  }

  // 이메일 전송
  const transporter = nodemailer.createTransport({
    service: 'naver',
    auth: {
      user: process.env.EMAIL_USER, // .env에서 가져오기
      pass: process.env.EMAIL_PASS
    }
  });

  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: 'malg-official@naver.com', // 수신자
    subject: `${email}에서 온 MALG 문의 내용입니다.`,
    text: `
      이름: ${name}
      회사: ${company}
      연락처: ${phone}
      이메일: ${email}

      ${message}
    `
  };

  transporter.sendMail(mailOptions, (error, info) => {
    if (error) {
      console.error('이메일 전송 실패:', error);
      return res.status(500).send('이메일 전송에 실패했습니다.');
    }
    return res.status(200).send('문의가 성공적으로 접수되었습니다.');
  });
});

export default router;
