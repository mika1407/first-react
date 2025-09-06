
export default function Tervehdys() {
return (
    <main className="main-container">
        <div>
            <h1>Fun facts about React!</h1>
            <ul className="facts-list">
                <li>Was first release in 2013</li>
                <li>Was originally created by Jordan Walke</li>
                <li>Has well over 200K stars on GitHub</li>
                <li>Is maintained bt Meta</li>
                <li>Powers thousands of enterpise apps, including mobile apps</li>
            </ul>
        </div>
         <iframe className="video"
            width="560" 
            height="315"
            src="https://www.youtube.com/embed/x4rFhThSX04?si=jZ9aBDaFb5r5jRBa" 
            title="YouTube video player" 
            frameBorder="0" 
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
            referrerPolicy="strict-origin-when-cross-origin" 
            allowFullScreen>
         </iframe>
    </main>
    )
}
