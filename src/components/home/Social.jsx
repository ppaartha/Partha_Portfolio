import React from 'react'

const Social = () => {
  return (
    <div className='home__social'>
        <a href="https://www.linkedin.com/in/ppaartha/" className="home__social-icon" target="_blank" rel="noopener noreferrer">
            <i className="uil uil-linkedin"></i>
        </a>
        <a href="https://scholar.google.com/citations?user=Npmwf88AAAAJ&hl=en" className="home__social-icon" target="_blank" rel="noopener noreferrer" aria-label="Google Scholar">
            <svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" aria-hidden="true">
                <path d="M5.242 13.769L0 9.5 12 0l12 9.5-5.242 4.269C17.548 11.249 14.978 9.5 12 9.5c-2.977 0-5.548 1.748-6.758 4.269zM12 10a7 7 0 1 0 0 14 7 7 0 0 0 0-14z" />
            </svg>
        </a>
        <a href="https://github.com/ppaartha" className="home__social-icon" target="_blank" rel="noopener noreferrer">
            <i className="uil uil-github-alt"></i>
        </a>
        <a href="https://www.instagram.com/ppaartha/" className="home__social-icon" target="_blank" rel="noopener noreferrer">
            <i className="uil uil-instagram"></i>
        </a>
        <a href="https://www.facebook.com/partha.ghosh.344658/" className="home__social-icon" target="_blank" rel="noopener noreferrer">
            <i className="uil uil-facebook"></i>
        </a>
    </div>
  )
}

export default Social