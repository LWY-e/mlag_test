const express = require('express');
const router = express.Router();
const nodemailer = require('nodemailer');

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
      user: "dipblu0808@naver.com", // .env에 저장
      pass: "PHCTDE7U1JFC"
    }
  });

  const mailOptions = {
    from: 'dipblu0808@naver.com',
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

module.exports = router;
