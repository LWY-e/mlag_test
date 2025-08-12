import type { RouteObject } from 'react-router-dom';
import { Navigate } from 'react-router-dom';

import Layout from '../layouts/Layout';
import AdminLayout from '../layouts/AdminLayout';

import Home from '../pages/Home';
import Company from '../pages/Company';
import Product from '../pages/Product';
import Support from '../pages/Support';
import Contact from '../pages/Contact';
import Notice from '../pages/Notice';
import NoticeDetail from '../pages/NoticeDetail';
import Faq from '../pages/Faq';
import Self from '../pages/Self';
import SelfDetail from '../pages/SelfDetail';
import QnaDetail from '../pages/QnaDetail'

import AdminLogin from '../pages/admin/AdminLogin';
import AdminNotice from '../pages/admin/AdminNotice';
import AdminNoticeWrite from '../pages/admin/AdminNoticeWrite';
import AdminNoticeDetail from '../pages/admin/AdminNoticeDetail';
import AdminFaqWrite from '../pages/admin/AdminFaqWrite';
import AdminFaq from '../pages/admin/AdminFaq';
import AdminSelfWrite from '../pages/admin/AdminSelfWrite';
import AdminSelf from '../pages/admin/AdminSelf';
import AdminSelfDetail from '../pages/admin/AdminSelfDetail';
import AdminQna from '../pages/admin/AdminQna';
import AdminQnaDetail from '../pages/admin/AdminQnaDetail';

const routes: RouteObject[] = [
  {
    path: '/',
    element: <Layout />,
    children: [
      { path: '', element: <Home /> },
      { path: 'company', element: <Company /> },
      { path: 'product', element: <Product /> },
      { path: 'support', element: <Support /> },
      { path: 'contact', element: <Contact /> },
      { path: 'self', element: <Self /> },
      { path: 'self/:id', element: <SelfDetail /> },
      { path: 'notice', element: <Notice /> },
      { path: 'notice/:id', element: <NoticeDetail /> },
      { path: 'faq', element: <Faq /> },
      { path: 'qna/:id', element: <QnaDetail /> },
    ],
  },
  {
    path: '/admin/login',
    element: <AdminLogin />,
  },
  {
    path: '/admin',
    element: <AdminLayout />,
    children: [
      { path: 'notice', element: <AdminNotice /> },
      { path: 'notice/write', element: <AdminNoticeWrite /> },
      { path: 'notice/:id', element: <AdminNoticeDetail /> },
      { path: 'faq', element: <AdminFaq /> },
      { path: 'faq/write', element: <AdminFaqWrite /> },
      { path: 'self', element: <AdminSelf /> },
      { path: 'self/write', element: <AdminSelfWrite /> },
      { path: 'self/:id', element: <AdminSelfDetail /> },
      { path: 'qna', element: <AdminQna /> },
      { path: 'qna/:id', element: <AdminQnaDetail /> },


      { index: true, element: <Navigate to="/admin/notice" /> }, // 기본 리디렉션
    ],
  },
];

export default routes;
