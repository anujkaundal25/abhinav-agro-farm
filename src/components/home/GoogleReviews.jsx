import React from 'react';

function GoogleReviews() {
  return (
    <div style={{ width: '100%', overflow: 'hidden' }}>
      <iframe
        src="https://widgets.sociablekit.com/google-reviews/iframe/25735120"
        title="Google Reviews"
        loading="lazy"
        style={{
          border: 'none',
          width: '100%',
          height: '620px', // widget content is ~600px tall on desktop and mobile
          display: 'block',
        }}
      />
    </div>
  );
}

export default GoogleReviews;