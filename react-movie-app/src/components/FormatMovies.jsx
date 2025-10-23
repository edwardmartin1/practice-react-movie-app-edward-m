const FormatMovies = (props) => {
    if (Array.isArray(props.movies)) {
        /* Use the map method to iterate over the 'items' array */
        return (
            <div>
                <ul>                    
                    {props.movies.map((movie) => (
                        // Each item rendered from a loop needs a unique 'key' prop
                        <li key={movie.id}>
                            {movie.name}
                        </li>
                    ))}
                </ul>
            </div>
        );
    }
}

export default FormatMovies;

