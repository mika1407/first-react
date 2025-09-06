import reactLogo from '../assets/react.svg'
import { Link } from 'react-router-dom'; // Tuo Link-komponentti

export default function Header() {
	return (
		<div className="header">
			<img src={reactLogo}  alt="React logo" />	
			<h1>Welcome to React!</h1>
			<nav>
				<ul>
					<li>
						<Link to="/">Home</Link>
					</li>
					<li>
						<Link to="/about">About</Link>
					</li>
					<li>
						<Link to="/contact">Contact</Link>
					</li>
				</ul>
			</nav>
		</div>
	)
}

