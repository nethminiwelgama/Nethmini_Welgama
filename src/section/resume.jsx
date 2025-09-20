import React from 'react';
import AOS from 'aos';
AOS.init();



const hero = () => {
	return(
		<div className="container">
			<div className="row">
				<div className="col-md-12 text-center">
	                <h2>My Resume</h2>
	                <div className="space-border"></div>
	            </div>
			</div>
			<div className="row gh-5">

				<div className="col-lg-6"
                    data-aos="fade-up"
                        data-aos-once="true"
                    >
                    <div className="p-4">
                        <h3 className="s_border">Experiences</h3>
                        <ul className="d_timeline">
                            <li className="d_timeline-item">
                                <h3 className="d_timeline-title">2024 - 2025</h3>
                                <p className="d_timeline-text">
                                	<span className="d_title"> Resource Hub(Group) </span>
                                	<span className="d_company"> @ WSO2</span>
                                	<p className="text-2xl ">
        2nd Year Software Project
      </p>

      <p className="text-gray-700">
        <span className="font-semibold">Role:</span> Full Stack Developer
      </p>

      <p className="text-gray-700">
        <span className="font-semibold">Technologies:</span> React.js, Ballerina, MySQL, GitHub, Choreo
      </p>

      <ul className="list-disc list-inside space-y-2 text-gray-700">
        <li>
          A centralized, open-source solution for <strong>resource management</strong>.
        </li>
        <li>
          Simplifies processes like <strong>resource requests, asset tracking, and maintenance scheduling</strong>.
        </li>
        <li>
          Includes <strong>employee meal preferences management</strong>.
        </li>
      </ul>
                                </p>
                            </li>
                            <li className="d_timeline-item">
                                <h3 className="d_timeline-title">2023 - 2024</h3>
                                <p className="d_timeline-text">
                                	<span className="d_title">Anon E-Commerce Website(Group)</span>
                                	<span className="d_company">Univercity Of Moratuwa</span>
                                 <p className="text-2xl ">
        1st Year E-commerce Website
      </p>

      <p className="text-gray-700">
        <span className="font-semibold">Role:</span> Frontend Developer
      </p>

      <p className="text-gray-700">
        <span className="font-semibold">Technologies:</span> HTML, CSS, JavaScript, MySQL, PHP
      </p>

      <ul className="list-disc list-inside space-y-2 text-gray-700">
        <li>
          Implemented <strong>responsive design</strong> for mobile and desktop
          platforms to ensure accessibility across devices.
        </li>
        <li>
          Designed features such as <strong>product browsing, secure checkout,
          and order management</strong> for both users and administrators.
        </li>
        <li>
          Integrated <strong>payment systems</strong> and enhanced the user
          interface for efficient product navigation and purchase flow.
        </li>
      </ul>
                                </p>
                                
                            </li>
                            <li className="d_timeline-item">
                                <h3 className="d_timeline-title">2008 - 2010</h3>
                                <p className="d_timeline-text">
                                	<span className="d_title">Graphic Designer</span>
                                	<span className="d_company">Kyros Studio</span>Lorem ipsum dolor sit amet consectetur adipisicing elit. Animi tempora perferendis vero officia enim impedit voluptatem dignissimos, veniam ratione est alias rerum aperiam, nam aliquam reprehenderit iste dolor.
                                </p>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="col-lg-6" 
                    data-aos="fade-up"
                        data-aos-once="true"
                    >
                    <div className="p-4">
                        <h3 className="s_border">Education</h3>
                        <ul className="d_timeline">
                            <li className="d_timeline-item">
                                <h3 className="d_timeline-title">2023 - Present</h3>
                                <p className="d_timeline-text">
                                	<span className="d_title"> B.SC. (HONS) IN
 INFORMATION TECHNOLOGY</span>
                                	<span className="d_company">University of Moratuwa</span> </p>
                            </li>
                            <li className="d_timeline-item">
                                <h3 className="d_timeline-title">2017 - 2020</h3>
                                <p className="d_timeline-text">
                                	<span className="d_title">G.C.E. ADVANCED LEVEL
 EXAMINATION</span>
                                	<span className="d_company"> Kekirawa central college - Anuradhapura</span> Biological stream
 B B B  |  Z- 1.4312 </p>
                            </li>
                            <li className="d_timeline-item">
                                <h3 className="d_timeline-title">2006 - 2004</h3>
                                <p className="d_timeline-text">
                                	<span className="d_title">G.C.E. ORDINARY LEVEL
 EXAMINATION</span>
                                	<span className="d_company"> Kekirawa central college - Anuradhapura</span>8A 1C
                                </p>
                            </li>
                        </ul>
                    </div>
                </div>
                <div className="spacer-double"></div>
			</div>
		</div>
	);
}

export default hero;