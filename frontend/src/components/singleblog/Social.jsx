
import React from 'react';
import { assets } from '../../assets/QuickBlog-Assets/assets';

function Social({ url, title }) {
    const articleUrl = url || window.location.href;
    const articleTitle = title || document.title;

    return (
        <div>
            <div className='space-y-3 mt-15 text-xs'>
                <h3 className='font-bold'>
                    Share this article on social media
                </h3>

                <div className='flex items-center gap-2'>

                    {/* Facebook */}
                    <a
                        href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(articleUrl)}`}
                        target='_blank'
                        rel='noopener noreferrer'
                    >
                        <img
                            style={{ width: '40px' }}
                            src={assets.facebook_icon}
                            alt='Share on Facebook'
                            className='cursor-pointer'
                        />
                    </a>

                    {/* Twitter / X */}
                    <a
                        href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(articleUrl)}&text=${encodeURIComponent(articleTitle)}`}
                        target='_blank'
                        rel='noopener noreferrer'
                    >
                        <img
                            style={{ width: '40px' }}
                            src={assets.twitter_icon}
                            alt='Share on Twitter'
                            className='cursor-pointer'
                        />
                    </a>

                    {/* Google Plus */}
                    <a
                        href='https://plus.google.com/'
                        target='_blank'
                        rel='noopener noreferrer'
                    >
                        <img
                            style={{ width: '40px' }}
                            src={assets.googleplus_icon}
                            alt='Google Plus'
                            className='cursor-pointer'
                        />
                    </a>

                </div>
            </div>
        </div>
    );
}

export default Social;
