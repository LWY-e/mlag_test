import '@css/company.css'

import logo from '@assets/logo/malg2.png'

const Company = () => {
    return (
        <section>
            <div className="container">
                <div className="bi">
                    <img src={logo} alt='Logo'></img>
                </div>
            </div>
        </section>
    )
}

export default Company