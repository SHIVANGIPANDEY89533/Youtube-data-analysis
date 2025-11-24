from googleapiclient.discovery import build
import pandas as pd

api_key = 'AIzaSyCqKi_LQdZdSfINEhMrJnkZgzCgAAVRIz8'  # Replace with your actual API key
youtube = build('youtube', 'v3', developerKey=api_key)

channel_id = 'UC_x5XG1OV2P6uZZ5FSM9Ttw'  # Example channel ID (Google Developers)

def get_channel_videos(channel_id):
    res = youtube.channels().list(id=channel_id, part='contentDetails').execute()
    playlist_id = res['items'][0]['contentDetails']['relatedPlaylists']['uploads']

    videos = []
    next_page_token = None
    while True:
        res = youtube.playlistItems().list(
            playlistId=playlist_id,
            part='snippet',
            maxResults=50,
            pageToken=next_page_token
        ).execute()
        videos += res['items']
        next_page_token = res.get('nextPageToken')
        if next_page_token is None: break

    video_data = []
    for video in videos:
        video_id = video['snippet']['resourceId']['videoId']
        title = video['snippet']['title']
        publish_date = video['snippet']['publishedAt']

        # Get video statistics
        stats = youtube.videos().list(id=video_id, part='statistics').execute()
        stats_items = stats.get('items', [])
        if stats_items:
            statistics = stats_items[0]['statistics']
            views = statistics.get('viewCount', 0)
            likes = statistics.get('likeCount', 0)
            comments = statistics.get('commentCount', 0)
        else:
            views = likes = comments = 0

        video_data.append({
            'video_id': video_id,
            'title': title,
            'publish_date': publish_date,
            'views': views,
            'likes': likes,
            'comments': comments
        })

    return pd.DataFrame(video_data)


df = get_channel_videos(channel_id)
print(df.head())
df.to_csv("youtube_videos.csv", index=False)
