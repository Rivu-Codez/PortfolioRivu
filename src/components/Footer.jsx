import { content } from '../content.js'

function Footer() {
  return <footer className="site-footer">© {new Date().getFullYear()} {content.footer.copyrightName}</footer>
}

export default Footer
