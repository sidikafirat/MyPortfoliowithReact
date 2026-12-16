import React, { useEffect, useState } from "react";
import { Container, Row, Col } from "react-bootstrap";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import colorSharp from "../assets/img/color-sharp.png";
import { getSkills } from "../services/api";

export const Skills = () => {

    const [skills, setSkills] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        getSkills()
            .then(setSkills)
            .catch((err) => setError(err.message))
            .finally(() => setLoading(false));
    }, []);

    const responsive = {
        superLargeDesktop: {
            breakpoint: { max: 4000, min: 3000 },
            items: 5
        },
        desktop: {
            breakpoint: { max: 3000, min: 1024 },
            items: 3
        },
        tablet: {
            breakpoint: { max: 1024, min: 464 },
            items: 2
        },
        mobile: {
            breakpoint: { max: 464, min: 0 },
            items: 1
        }
    };

    return (
        <section className="skill" id="skills">
            <Container>
                <Row>
                    <Col>
                        <div className="skill-bx">
                            <h2>Skills</h2>

                            <p>
                                Here is a list of technologies
                                and concepts I am familiar with.
                                I am continuously learning and
                                staying up-to-date with technology.
                            </p>

                            {loading && <p>Loading skills...</p>}

                            {error && (
                                <p>Skills are temporarily unavailable.</p>
                            )}

                            {!loading && !error && skills.length === 0 && (
                                <p>No skills available yet.</p>
                            )}

                            {!loading && !error && skills.length > 0 && (
                                <Carousel
                                    responsive={responsive}
                                    infinite={skills.length > 5}
                                    className="skill-slider"
                                >
                                    {skills.map((skill) => (
                                        <div className="item" key={skill.id}>
                                            <h5>{skill.name}</h5>
                                            <p>{skill.category}</p>
                                        </div>
                                    ))}
                                </Carousel>
                            )}
                        </div>
                    </Col>
                </Row>
            </Container>

            <img
                className="background-image-left"
                src={colorSharp}
                alt=""
            />
        </section>
    );
};