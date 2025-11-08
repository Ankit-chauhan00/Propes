import React from 'react'

const Card = (propes) => {
  return (
    <div className='parent'>
        <div className="left">
            <div className="profile">
                <img src='https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcRUmv-t9SqP1ka5jaPZFxQUMDp1QKdzA7V1z6UypXVI0n11zF7B3QpBY6eGhnyMEqYks4WgZvuuOXXg4nKsDM2jBlT3D09NdaYL4j7Gz_rJmwuM_LWIFMRkCHt-TIPV4HtXB0mEn11j1I8&s=19' ></img>
            </div>
            <div className="about">
                <div className="activity">
                    <h5>Your activity</h5>
                    <span>53%</span>
                </div>
                <div className="rating">
                    <h5>Rating</h5>
                    <span>5.3</span>
                </div>
            </div>
        </div>
        <div className="right">
            <div className="right-top">
                <div className="name"><h5>{propes.studentdata.name}</h5></div>
                <button>Edit</button>
            </div>
            <div className="right-bottom">
                <div className="information">
                    <p>Email : {propes.studentdata.email}</p>
                    <br></br>
                    <p>Dob : {propes.studentdata.dob}</p>
                    <br></br>
                    <p>Roll-No : 2220855</p>
                    <br></br>
                    <p>Course : Beth-CSE</p>
                    <br></br>
                    <p>Collage : COE</p>

                </div>
            </div>
        </div>
    </div>
  )
}

export default Card