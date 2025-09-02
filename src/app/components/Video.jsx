export function Youtubevid() {
  return (
    <div className="video w-[60%] h-[15vh] flex gap-4 m-3">
      <div className="image relative rounded-[10px] bg-[url('https://i.ytimg.com/vi/ltLUadnCyi0/hq720.jpg?sqp=-oaymwEnCNAFEJQDSFryq4qpAxkIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB&rs=AOn4CLB4hEmisZzgmQFLsS6uuuvfiGqrUw')] w-[60%] bg-contain bg-no-repeat ">
        <div className="length absolute right-2 bottom-1 bg-black/60 text-white text-[15px]">
          <p>40:06</p>
        </div>
      </div>
      <div className="text-box flex flex-col justify-between">
        <div className="description">
          <p>A tale of two problem solvers | Average cube shadow area</p>
        </div>
        <div className="credential flex gap-2 items-center">
          <div className="channelPic w-6 h-6 bg-contain rounded-4xl bg-[url(https://yt3.ggpht.com/ytc/AIdro_nFzZFPLxPZRHcE3SSwzdrbuWqfoWYwLAu0_2iO6blQYAU=s68-c-k-c0x00ffffff-no-rj)] "></div>
          <div className="channelName">
            <p>3Blue1Brown</p>
          </div>
        </div>
        <div className="stats flex gap-4">
          <div className="views">
            <p>4.3M views</p>
          </div>
          <div className="date">
            <p>9 years ago</p>
          </div>
        </div>
      </div>
    </div>
  );
}
