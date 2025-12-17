import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { useFirebase } from '../context/firebase.context';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Cards = (props) => {
    const firebase = useFirebase();
    const navigate = useNavigate();
    const [url, setURL] = useState(null);
    const [likes, setLikes] = useState(0);

    useEffect(() => {
        // Fetch image URL
        firebase.getImageURL(props.imageURL).then((url) => setURL(url));

        // Set up real-time listener for likes count
        const unsubscribe = firebase.getArticleLikes(props.id, (currentLikes) => {
            setLikes(currentLikes);
        });

        // Clean up the listener on unmount
        return () => unsubscribe();
    }, [firebase, props.imageURL, props.id]);

    const handleLike = () => {
        firebase.likeArticle(props.id);
    };

};

export default Cards;