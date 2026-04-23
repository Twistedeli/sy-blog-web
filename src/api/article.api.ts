import request from './request.api';

export const getArticles = () => request.get('/article');

export const createArticle = (data: any) => request.post('/article', data);